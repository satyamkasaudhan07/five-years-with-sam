# Five Years Since That First Hello (24.12.2021 — 24.12.2026)

A personal, cinematic digital love letter and vintage scrapbook built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

Designed as an eight-chapter interactive keepsake — completely private, with zero tracking, zero analytics, no external photo hosting, and no backend.

---

## Quick Start

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

---

## Personalizing Everything (One File!)

All personal names, dates, messages, captions, apology text, letter paragraphs, and music settings live in **`src/data/story.js`**. You do not need to edit any React component files.

Things to personalize before sharing:
1. `recipientName` — replace `"[Her Name]"` with her name.
2. `dates.firstConversationISO` — adjust the time on `2021-12-24` if you remember when that first message happened (IST `+05:30`).
3. `apology.personalNote` & `apology.personalCommitment` — write your real mistake and honest responsibility in your own words.
4. `origin.timeline` — optionally fill in the editable milestone labels for 2022–2025.
5. `origin.firstChatScreenshot` — keep `null` if no chat screenshot is used, or point to an image in `public/photos/`.
6. `memories.photos` — customize captions, notes, dates, and `featured: true` (up to 4 photos appear in Chapter 8's finale keepsake strip).
7. `littleThings.notes` — personalize the 5 folded handwritten notes (Years I–V).
8. `letter.salutation` — replace `"[Her Name]"` and tweak any paragraphs if desired.

---

## Photos

All 13 original uploaded photographs are copied to `public/photos/` with URL-safe filenames and **zero face edits or aspect-ratio cropping**. The single HEIC photo (`20261110_145931.heic`) was faithfully converted to JPEG (`2026-11-10-memory-2.jpg`) using `heif-convert` so all Android and desktop browsers can display it reliably.

| File in `public/photos/` | Aspect | Date |
| --- | --- | --- |
| `2023-02-07-one-frame.jpg` | Portrait | 7 February 2023 |
| `2024-02-14-memory.jpg` | Landscape | 14 February 2024 |
| `2024-11-03-memory.jpg` | Landscape | 3 November 2024 |
| `2025-10-25-memory.jpg` | Landscape | 25 October 2025 |
| `2025-12-16-memory.jpg` | Landscape | 16 December 2025 |
| `2025-12-17-memory-1.jpg` | Landscape | 17 December 2025 |
| `2025-12-17-memory-2.jpg` | Landscape | 17 December 2025 |
| `2026-02-13-memory.jpg` | Portrait | 13 February 2026 |
| `2026-02-17-memory.jpg` | Portrait | 17 February 2026 |
| `2026-11-10-memory-1.jpg` | Portrait | 10 November 2026 |
| `2026-11-10-memory-2.jpg` | Portrait | 10 November 2026 (converted from HEIC) |
| `snapchat-square.jpg` | Square | Undated |
| `snapchat-portrait.jpg` | Portrait | Undated |

---

## Optional Background Music

1. Place an `.mp3` audio file you have permission to use at:
   `public/music/kinna-sona.mp3`
2. Or update `story.music.src` in `src/data/story.js`.
3. Playback **only starts after pressing the Music button** (never autoplays). If the file isn't added yet, clicking the button shows a gentle reminder instead of an error.

---

## Keeping Personal Photos Private (Access-Controlled Deployment)

Because this website contains real personal photographs, **avoid publishing it as a public search-indexed site**:

- `index.html` already includes `<meta name="robots" content="noindex, nofollow" />`.
- **Keep your GitHub repository private** if pushing the code to GitHub (or add `public/photos/` to `.gitignore` if you ever make the repo public).
- **Recommended private sharing options:**
  1. **Local / In-person preview**: Run `npm run preview -- --host` on your phone/laptop over local Wi-Fi.
  2. **Cloudflare Pages + Cloudflare Access**: Deploy the `dist/` folder and restrict access to her email address via a free Zero Trust Access policy (one-time PIN).
  3. **Netlify Password Protection**: Pro plan supports site-wide password protection on the deployed URL.
  4. **Vercel Password Protection / Private Shareable Link**: Restricts access behind a password or Vercel login.
  5. **Static encrypted wrapper (e.g., Staticrypt)**: Password-encrypts `dist/index.html` client-side so even static hosting requires a passphrase (note: static image assets in `public/photos/` remain unencrypted unless served behind Access control / auth).

---

## Navigation & Accessibility

- **Prev / Next buttons** at the bottom of every screen.
- **Chapter Index drawer** (`01 / 08` button in the top-left) lets you jump straight to any chapter.
- **Keyboard navigation**: `ArrowLeft` / `ArrowRight` change chapters; `Escape` / `ArrowLeft` / `ArrowRight` control the photo Lightbox.
- **Mobile swipe**: Horizontal swipe moves between chapters (and flips through photos in Chapter 4's carousel).
- **Reduced motion**: Honors `prefers-reduced-motion` across all Framer Motion and CSS animations.
