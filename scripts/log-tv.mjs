// Logs the TV's current state to data/usage.csv. Run by GitHub Actions on a schedule.
// Token comes from the SMARTTHINGS_TOKEN repo secret (never hard-coded).
import { appendFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';

const TOKEN = process.env.SMARTTHINGS_TOKEN;
const DEVICE = '7ecdbf54-4088-e986-48ed-a7ab3accab1d';
const BASE = `https://api.smartthings.com/v1/devices/${DEVICE}`;
const H = { Authorization: `Bearer ${TOKEN}` };

function appName(raw){
  if(!raw) return '';
  if(raw === 'org.tizen.menu' || /csfs|\.menu/i.test(raw)) return 'Home/Menu';
  if(/youtube/i.test(raw)) return 'YouTube';
  if(/netflix/i.test(raw)) return 'Netflix';
  if(/prime|amazon/i.test(raw)) return 'Prime';
  if(/hotstar/i.test(raw)) return 'Hotstar';
  if(/dtv|livetv|tvplus/i.test(raw)) return 'Live TV';
  return raw.length > 24 ? 'Other app' : raw;
}

async function j(url, opts){ const r = await fetch(url, opts); return r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)); }

async function main(){
  if(!TOKEN){ console.error('No SMARTTHINGS_TOKEN set'); process.exit(1); }
  let online = 0, power = 'unknown', app = '';
  try {
    const h = await j(`${BASE}/health`, { headers: H });
    online = h.state === 'ONLINE' ? 1 : 0;
    if(online){
      // nudge the TV to push fresh state, then read it
      await fetch(`${BASE}/commands`, { method:'POST', headers:{...H,'Content-Type':'application/json'},
        body: JSON.stringify({commands:[{component:'main',capability:'refresh',command:'refresh'}]}) }).catch(()=>{});
      await new Promise(r => setTimeout(r, 1500));
      const s = (await j(`${BASE}/status`, { headers: H })).components.main;
      power = s.switch?.switch?.value ?? 'unknown';
      app = appName(s.tvChannel?.tvChannelName?.value || '');
    } else {
      power = 'off';   // offline from SmartThings ≈ TV in standby/off
    }
  } catch(e){
    console.error('read failed:', e.message);
    app = 'error';
  }

  const row = `${new Date().toISOString()},${online},${power},${app}\n`;
  if(!existsSync('data')) mkdirSync('data');
  if(!existsSync('data/usage.csv')) writeFileSync('data/usage.csv', 'timestamp,online,power,app\n');
  appendFileSync('data/usage.csv', row);
  console.log('logged:', row.trim());
}
main();
