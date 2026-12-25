# Spotify Clone (React + Vite)

A dark-mode music player web app built with **React** and **Vite**, inspired by Spotify. It includes a sidebar library, quick-access cards, a search bar, a track list with favorites (likes), and a bottom audio player bar.

## Features

- **Spotify-inspired dark UI:** Sidebar navigation, library playlists, sticky glass-blur search header, and a bottom player bar.
- **Real audio playback for 3 tracks:** *Night Drive*, *Electric Horizon*, and *Rainy Lo-Fi* play sample MP3 tracks with play/pause, previous/next switching, seek bar, and volume control.
- **15 mock tracks:** Additional tracks (*Sunset Blvd*, *Lost in Tokyo*, *Gravity Zero*, and more) to populate the catalog and test UI states.
- **Search & Likes:** Filter tracks by title or artist, and toggle favorites with the heart icon (updates the *Любимые треки* counter).
- **Active track indicator:** Animated equalizer bars and highlight styling on the currently playing track.

## Project Structure

```text
spotify/
├── public/
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Build for production**

   ```bash
   npm run build
   ```

## Notes

- Track covers load placeholder images from `picsum.photos`, and the 3 playable tracks stream sample MP3 files from `soundhelix.com` (an internet connection is required for those assets).
- The remaining 15 tracks are placeholder entries without audio files (`hasAudio: false`).
