# Pastel Music — Next.js Prototype

Responsive music streaming UI prototype based on the supplied four-screen reference.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Build for production
```bash
npm run build
npm start
```

## Implemented prototype interactions
- Four navigation sections: Home, Search, Library, Profile
- Search input and category filters
- Select/play/pause/next/previous tracks and seek progress
- Like/unlike songs
- Playlist and artist selection feedback
- Player queue / lyrics toggle
- Download, share, add-to-playlist and settings feedback (prototype UI only)
- Responsive desktop, tablet and mobile layouts

## Notes
- This is a front-end prototype. It does not connect to a music catalogue, authentication, persistent storage, or streaming backend.
- Album art and artist photos are loaded from Unsplash URLs, so an internet connection is required for those images.
- The play controls simulate player state; they do not stream actual audio.

## Login page (prototype)
- Login route: `/login`
- This is a front-end prototype only. It checks that email/password are filled and stores the demo user in localStorage/sessionStorage; no real authentication server is connected.
