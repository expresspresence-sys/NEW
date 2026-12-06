# How to Customize Your Gift Website & Add Images / Audio

Everything personal (names, messages, photos, background images, music, and game prizes) is controlled from one file: **`src/config/giftConfig.ts`**.

## 1. Adding Your Background Images, Photos & Audio
Drop your files into the `public/assets/` folders inside `d:\NEW\`:

- **Background images** (for Hero cover, Hub backdrop, or Story cover):
  Put them in `public/assets/backgrounds/` (e.g., `hero.jpg`, `hub-bg.jpg`)
  Reference them in `src/config/giftConfig.ts` as `"/assets/backgrounds/hero.jpg"`.

- **Personal photos** (for Story memories, Universe photo grid, Vinyl album art, and 3D Island frames):
  Put them in `public/assets/photos/` (e.g., `memory-1.jpg`, `memory-2.jpg`)
  Reference them in `src/config/giftConfig.ts` as `"/assets/photos/memory-1.jpg"`.

- **Music & Voice Notes** (optional MP3 / M4A / WAV):
  Put them in `public/assets/audio/` (e.g., `our-song.mp3`, `voice-note.mp3`)
  Reference them in `src/config/giftConfig.ts` as `"/assets/audio/our-song.mp3"`.
  *(If left empty, the app automatically uses its built-in ambient Web Audio synthesizer so there is never silence or a broken player.)*

## 2. Editing Text, Names, Password & Occasion
Open `src/config/giftConfig.ts` and edit:
- `recipientName` & `senderName`
- `occasionLabel` (e.g. `"Birthday"`, `"Anniversary"`, `"For You"`, `"I'm Sorry"`)
- `password`: set `enabled: true` and `code: "your-secret"` if you want a lock screen
- `storyChapters`, `letterPages`, `reasons`, `memories`, `openWhenCards`, `spinPrizes`, and `islandStops`.

## 3. Running Locally or Deploying Permanently
- Run `npm run dev` to preview on your laptop (and open your local IP on your phone to test mobile!).
- Deploy to **Vercel** (free) to get a permanent shareable link they can revisit years later.
