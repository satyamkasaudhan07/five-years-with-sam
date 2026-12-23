# PROJECT_HANDOFF.md

> Continuity document for AI coding assistants (Claude, Gemini, Antigravity) so development can continue seamlessly without re-explaining context.

## 1. Project Purpose & Complete Requirements
- **Occasion**: Five-year anniversary of the day Satyam and his girlfriend first talked — **24 December 2021 → 24 December 2026** (midnight IST, `+05:30`). Not their official relationship anniversary, but the anniversary of their first conversation.
- **Emotional context**: She is currently upset with Satyam. The site must be a sincere, understated, heartfelt apology and digital scrapbook — never childish, guilt-tripping, or over-engineered.
- **Core constraints**:
  - Do NOT invent personal memories, relationship milestones, or fake chat messages.
  - Keep all personal content editable in `src/data/story.js`.
  - Never modify, regenerate, or beautify their faces; preserve natural aspect ratios.
  - No backend, no tracking, no analytics, no automatic transmission of user choices.
  - Entire website previewable at any time (even before midnight IST).
  - Mobile-first (excellent Android performance), zero horizontal scroll, respects `prefers-reduced-motion`.

## 2. Technology Stack
- **React 18** + **Vite 6**
- **Tailwind CSS 3.4** + PostCSS + Autoprefixer
- **Framer Motion 11** (`<MotionConfig reducedMotion="user">`)
- **Lucide React** icons
- Google Fonts: `Cormorant Garamond` (editorial serif headings), `Lora` (body serif), `Caveat` (handwritten notes/captions), `DM Sans` (small UI labels)

## 3. Folder Structure
```text
/home/antigravity/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── README.md
├── PROJECT_HANDOFF.md
├── public/
│   ├── music/                  # Place optional kinna-sona.mp3 here
│   └── photos/                 # 13 real uploaded photos (HEIC converted to JPEG)
└── src/
    ├── main.jsx
    ├── App.jsx                 # 8-chapter router, keyboard & swipe navigation, dark/light transition
    ├── index.css               # Design tokens, cotton-paper texture, washi tape, glass nav
    ├── data/
    │   └── story.js            # ALL editable text, dates, photo metadata, letter, music config
    ├── utils/
    │   └── timeUtils.js        # IST countdown & calendar-accurate elapsed counter
    ├── components/
    │   ├── ApologyBear.jsx     # Original minimal SVG teddy bear holding paper heart
    │   ├── BotanicalDecor.jsx  # Pressed-flower corners, hand-drawn heart, sprig divider
    │   ├── ChapterNav.jsx      # Top index/dots header, music toggle, bottom prev/next
    │   ├── FloatingPetals.jsx  # Hardware-accelerated floating blush/lavender petals
    │   ├── Lightbox.jsx        # Full-screen photo viewer (zoom, swipe, keyboard)
    │   ├── MusicToggle.jsx     # Optional audio player (graceful missing-file popover)
    │   ├── SafeImage.jsx       # Lazy-loaded natural aspect ratio image + fallback card
    │   └── WaxSeal.jsx         # Tactile scalloped SVG wax seal with embossed monogram
    └── chapters/
        ├── Chapter01FirstHello.jsx
        ├── Chapter02Apology.jsx
        ├── Chapter03Origin.jsx
        ├── Chapter04Memories.jsx
        ├── Chapter05LittleThings.jsx
        ├── Chapter06TurnBackTime.jsx
        ├── Chapter07Letter.jsx
        └── Chapter08Finale.jsx
```

## 4. Design System
- **Surfaces**: Ivory `#FAF6F1`, Aged Paper `#F4EDE4`, Cotton Letter `#FDFBF7`
- **Accents**: Blush `#F0DCE1`/`#E5C5CD`, Dusty Rose `#B87382`, Deep Rose `#8F4E5D`, Rose Ink `#703846`, Lavender `#E6E0EE`/`#6E6385`, Champagne `#C8A878`
- **Ink**: Espresso `#3A2B2E`, Soft `#5E4A4E`, Muted `#7B656A`
- **Finale Night Sky**: Midnight plum `#16111D` → `#1E1726` → `#2A2036`
- **Effects**: Subtle SVG fractalNoise paper grain, faint stationery lines on `.letter-paper`, translucent `.washi-tape`, subtle `.glass-nav` floating bars, soft natural shadows.

## 5. Completed Features
- [x] Copied all 12 uploaded JPEGs to `public/photos/` with URL-safe names.
- [x] Installed `libheif-examples` + `libheif-plugin-libde265` and faithfully converted `20261110_145931.heic` → `public/photos/2026-11-10-memory-2.jpg` (`2296x4080`, upright orientation verified visually).
- [x] Inspected `Screenshot_2023-02-07-21-00-09-945_com.instagram.android.jpg` — confirmed it is a photo of them together (NOT a chat screenshot), so it lives in Chapter 4 Memories and `origin.firstChatScreenshot` stays `null`.
- [x] Built all 8 interactive chapters with smooth `AnimatePresence` transitions, keyboard navigation (`ArrowLeft`/`ArrowRight`), mobile swipe navigation, top chapter index drawer, and bottom Prev/Next controls.
- [x] Chapter 1: Wax-sealed envelope opening animation, intensifying petals, live IST midnight countdown switching cleanly to celebration message after `2026-12-24T00:00:00+05:30`.
- [x] Chapter 2: Minimal sincere apology, original animated SVG teddy bear holding a pulsing paper heart, editable personal reflection card.
- [x] Chapter 3: Animated December 2021 calendar with drawn ink circle around day 24, live elapsed years/months/days/hours/minutes/seconds counter, 2021–2026 timeline.
- [x] Chapter 4: All 13 real photos in Polaroid frames (`object-contain` preserving aspect ratios & faces), mobile swipe carousel + thumbnail strip, desktop draggable polaroids, chronological Timeline toggle, full-screen Lightbox with swipe/keyboard support.
- [x] Chapter 5: Five interactive paper-fold notes (`Year I`–`Year V`) with `rotateX` unfold animation, open counter, and Fold/Unfold all toggle.
- [x] Chapter 6: Original reversing SVG clock, click-to-reveal promises one by one (plus `"Show all thoughts"`), closing serif vow.
- [x] Chapter 7: Sealed ivory envelope unfolding into full textured handwritten letter (Satyam's exact draft), optional typewriter replay & instant full-letter reveal.
- [x] Chapter 8: Midnight starry sky, tasteful canvas fireworks, floating dark-mode petals, 4 featured keepsake polaroids (`2023-02-07`, `2024-11-03`, `2025-12-16`, `2026-11-10-2`), two equal pressure-free local response choices, replay & revisit photos buttons.
- [x] Accessible optional music toggle with graceful missing-file popover.

## 6. Incomplete / Ready for User Personalization
- Placeholder fields in `src/data/story.js` await Satyam's real words:
  - `recipientName` & `letter.salutation` (`[Her Name]`)
  - `apology.personalNote` & `apology.personalCommitment`
  - Optional milestone labels in `origin.timeline` (2022–2025)
  - Optional captions on 2025–2026 and undated Snapchat photos
  - Five year notes in `littleThings.notes`
  - Optional audio file at `public/music/kinna-sona.mp3`
- Optional: compress `public/photos/2026-11-10-memory-2.jpg` (~2.7MB) slightly ONLY if loading feels slow on slow mobile networks (keep untouched otherwise).

## 7. Known Issues / Notes
- `npm install` warned that `esbuild` postinstall script was blocked by `allowScripts`; verify `npm run build` succeeds cleanly (or run `node node_modules/esbuild/install.js` if Vite complains).
- `public/music/kinna-sona.mp3` is not bundled (by design, user supplies a licensed song). Clicking Music shows a friendly inline setup tooltip instead of throwing a runtime error.
- Google Fonts require internet access; fallback fonts (`Georgia`, `cursive`, `system-ui`) preserve readability offline.

## 8. Setup & Build Instructions
```bash
npm install
npm run dev       # Local dev server (port 5173, host exposed)
npm run build     # Production build to dist/
npm run preview   # Preview production build
```

## 9. Important Architectural Decisions
1. **Single source of truth (`src/data/story.js`)**: Every editable string, date, photo entry, caption, apology note, letter paragraph, and music option is decoupled from JSX components.
2. **No face cropping**: Polaroid frames and Lightbox use `object-contain` inside fixed aspect frames so natural proportions are preserved and faces near frame edges (like the 2023 Instagram story screenshot) are never sliced off.
3. **Chapter 4 swipe isolation**: Root swipe navigation in `App.jsx` yields to Chapter 4 when active so swiping through the mobile photo carousel does not accidentally jump chapters.
4. **Honest zero-tracking finale**: Chapter 8's `"I'm ready to talk"` / `"I need a little more time"` buttons operate purely in React component state and explicitly note that nothing is sent or recorded.
5. **Privacy**: `index.html` sets `noindex, nofollow`. See `README.md` for access-controlled deployment options.

## 10. Exact Next Steps
1. Satyam edits `src/data/story.js` with `[Her Name]`, his real apology, captions, and 5 folded year notes.
2. Optionally drop an audio track at `public/music/kinna-sona.mp3`.
3. Optionally check loading speed on Android over cellular; resize/re-encode `2026-11-10-memory-2.jpg` down to max 1800px height only if needed (preserving EXIF orientation & zero beautification).
4. Run `npm run build` and deploy behind access control (Cloudflare Access / password protection) or serve privately.
