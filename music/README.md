# SSAI Music — Mobile-First Music & Synced Lyrics Player

A mobile-first, zero-backend music streaming web app built with plain HTML, CSS, and JavaScript (`index.html`, `style.css`, `script.js`).

## Setup

1. Open `script.js` and edit **line 1**:
   ```js
   const API_KEY = "PASTE_YOUR_KEY_HERE";
   ```
   Replace `PASTE_YOUR_KEY_HERE` with your YouTube Data API v3 key.
2. Run locally with any static server:
   ```powershell
   npx --yes serve .
   ```

## Features & Architecture

- **Browsing & Metadata (`iTunes Search API` + `Deezer JSONP`, no key)**: Fetches high-resolution covers (`600x600` iTunes, `cover_xl` Deezer), track metadata, artist discographies, album tracklists, and related artists, cached for 6 hours in `localStorage`.
- **Playback (`YouTube Data API v3` + `YouTube IFrame Player API`)**: Scores official topic/label audio tracks, caches `videoId` permanently in `localStorage`, and uses 30s previews only as a fallback when YouTube playback is unavailable.
- **Artist & Album Pages + Library**: Explore top songs, studio albums, singles/EPs, related artists, saved albums, followed artists, favorites, and listening history (last 200 plays).
- **Lyrics (`LRCLIB`)**: Fetches synced `[mm:ss.xx]` or plain lyrics from `lrclib.net`, renders word-sweep karaoke highlighting synced to playback time, supports manual sync offset adjustments, tap-to-seek, and custom query retries.
- **Installable PWA**: Configured with `manifest.webmanifest`, rounded dark plum app icons (`32`, `180`, `192`, `512`), and standalone mobile display support.
