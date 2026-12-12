# 📺 TV Remote Dashboard

A phone- and laptop-friendly web remote for a Samsung TV, driven through the
**SmartThings cloud API**. Pure static site — runs on GitHub Pages, no backend.

## Features
- Power on/off, with remote wake
- Volume slider, up/down, mute
- App launcher (YouTube, Netflix, Prime, Hotstar)
- Directional D-pad + OK / Back / Exit / Home / Menu
- Playback transport (play, pause, stop, rewind, fast-forward)
- Channel up/down
- Live status with auto-refresh, online/offline indicator

## Security
- No secrets in the code. Your **SmartThings token is entered in the browser**
  and stored only in that device's `localStorage` — never committed, never uploaded.
- Each device (phone, laptop) stores its own token locally.

## Setup
1. Get a SmartThings personal access token at
   <https://account.smartthings.com/tokens> (enable **Devices** permissions).
2. Open the site, paste the token when prompted.

> Note: SmartThings personal tokens may expire after 24 hours. If controls stop
> working with an auth error, generate a fresh token and paste it in via ⚙️ Settings.

## Deploy to GitHub Pages
1. Push this folder to a GitHub repo.
2. Repo **Settings → Pages → Source: `main` branch / root**.
3. Open the published `https://<user>.github.io/<repo>/` URL.

## Configuration
The TV's SmartThings device ID is set in `index.html` as `DEVICE_ID`.
