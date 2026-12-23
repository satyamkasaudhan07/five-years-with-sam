/**
 * ============================================================================
 *  STORY CONFIGURATION — PERSONALIZED FOR SAM
 * ============================================================================
 *  All names, dates, photo paths, captions, apology text, folded notes, letter
 *  content, and music settings live in this single file.
 *
 *  Privacy note: All data stays local in this bundle. Nothing is tracked,
 *  logged, or sent anywhere.
 */

export const story = {
  // ── People ─────────────────────────────────────────────────────────────────
  recipientName: 'Sam',
  senderName: 'Satyam',

  // ── Key Dates (Indian Standard Time, +05:30) ───────────────────────────────
  dates: {
    firstConversationISO: '2021-12-24T00:00:00+05:30',
    anniversaryMidnightISO: '2026-12-24T00:00:00+05:30',
    startLabel: '24.12.2021',
    endLabel: '24.12.2026',
    spanLabel: '24.12.2021 — 24.12.2026',
    firstDayReadable: '24 December 2021',
    fifthYearReadable: '24 December 2026',
  },

  // ── Optional Background Music ──────────────────────────────────────────────
  // Place an audio file you have permission to use at: public/music/our-song.mp3
  // Playback only begins when the visitor presses the music toggle button.
  music: {
    enabled: true,
    src: '/music/our-song.mp3',
    title: 'Our Song',
    subtitle: 'Optional background melody',
    volume: 0.36,
  },

  // ── Chapter Metadata (used for subtle navigation & progress) ───────────────
  chapters: [
    { id: 'first-hello', number: '01', title: 'The First Hello' },
    { id: 'apology', number: '02', title: 'My Apology' },
    { id: 'where-it-began', number: '03', title: 'Where It All Began' },
    { id: 'memories', number: '04', title: 'Our Memories' },
    { id: 'little-things', number: '05', title: 'The Little Things' },
    { id: 'turn-back-time', number: '06', title: 'If I Could Turn Back Time' },
    { id: 'letter', number: '07', title: 'My Letter to You' },
    { id: 'finale', number: '08', title: 'The Finale' },
  ],

  // ── Chapter 1 — The First Hello ────────────────────────────────────────────
  firstHello: {
    eyebrow: 'A quiet keepsake for Sam',
    headline: 'Five years since that first hello.',
    subline: "Of all the ordinary days, one became a date I'll always remember.",
    openButton: 'Open your little surprise',
    afterOpenNote: 'Take your time. Turn each page whenever you feel ready.',
    continueButton: 'Begin reading',
    countdownLabel: 'Until five years to the minute (IST)',
    celebrationMessage: 'Midnight has passed — happy five years since our first hello, Sam.',
  },

  // ── Chapter 2 — My Apology ─────────────────────────────────────────────────
  apology: {
    eyebrow: 'Chapter Two',
    heading: "Before we celebrate, there's something I need to say.",
    message:
      "I'm genuinely sorry. I know a beautiful website cannot undo what happened. You deserve to have your feelings heard, and I want to understand you better rather than just explain myself.",
    personalReflectionLabel: 'From me, honestly',
    personalNote:
      "Sam, I'm truly sorry for hurting you and letting you feel unheard. When something goes wrong between us, my instinct shouldn't be to rush past it or defend myself — it should be to pause, care about how it landed on your heart, and own my part completely.",
    personalCommitment:
      "Moving forward, I want to slow down, listen with real patience, and make sure you always feel respected and safe telling me how you feel.",
    buttonLabel: "There's something else I want to share",
  },

  // ── Chapter 3 — Where It All Began ─────────────────────────────────────────
  origin: {
    eyebrow: 'Chapter Three',
    heading: 'Five years ago, we talked for the very first time.',
    subline:
      'Neither of us knew how much that ordinary conversation would come to mean.',
    calendarMonth: 'December',
    calendarYear: 2021,
    highlightDay: 24,
    firstChatScreenshot: null,
    counterHeading: 'Time since that first conversation',
    counterFootnote:
      'Counting every moment softly since 24 December 2021.',
    timeline: [
      { year: '2021', date: '24 Dec', label: 'The first hello', isEditable: false },
      { year: '2022', date: 'Year One', label: 'Learning to know each other', isEditable: false },
      { year: '2023', date: '07 Feb', label: 'Finally in one frame', isEditable: false },
      { year: '2024', date: 'Year Three', label: 'Ordinary days made softer', isEditable: false },
      { year: '2025', date: 'Dec', label: 'Winter fog & city lights', isEditable: false },
      { year: '2026', date: '24 Dec', label: 'Five years of knowing you', isEditable: false },
    ],
    continueButton: 'Walk through our photographs',
  },

  // ── Chapter 4 — Our Memories ───────────────────────────────────────────────
  memories: {
    eyebrow: 'Chapter Four',
    heading: 'Our Memories',
    subline:
      'Real moments saved just as they were. Tap any polaroid to look closer, or arrange them on desktop.',
    photos: [
      {
        id: 'p-2023-02-07',
        src: '/photos/2023-02-07-one-frame.jpg',
        date: '2023-02-07',
        displayDate: '7 February 2023',
        caption: 'The days I wish I could experience again.',
        note: 'Finally in one frame — still one of my favorites.',
        rotation: -2.4,
        aspect: 'portrait',
        featured: true,
        tape: 'blush',
      },
      {
        id: 'p-2024-02-14',
        src: '/photos/2024-02-14-memory.jpg',
        date: '2024-02-14',
        displayDate: '14 February 2024',
        caption: 'Winter sunshine and the easiest smiles.',
        note: 'Some moments deserve their own little corner of the world.',
        rotation: 2.1,
        aspect: 'landscape',
        featured: false,
        tape: 'lavender',
      },
      {
        id: 'p-2024-11-03',
        src: '/photos/2024-11-03-memory.jpg',
        date: '2024-11-03',
        displayDate: '3 November 2024',
        caption: 'Ordinary days that became beautiful memories.',
        note: 'A quiet green lane and nowhere to hurry.',
        rotation: -1.6,
        aspect: 'landscape',
        featured: true,
        tape: 'blush',
      },
      {
        id: 'p-2025-10-25',
        src: '/photos/2025-10-25-memory.jpg',
        date: '2025-10-25',
        displayDate: '25 October 2025',
        caption: 'That laugh I never want to take for granted.',
        note: 'Caught completely off guard, in the best way.',
        rotation: 2.8,
        aspect: 'landscape',
        featured: false,
        tape: 'lavender',
      },
      {
        id: 'p-2025-12-16',
        src: '/photos/2025-12-16-memory.jpg',
        date: '2025-12-16',
        displayDate: '16 December 2025',
        caption: 'India Gate in the winter mist, side by side.',
        note: 'Cold air, warm memories.',
        rotation: -2.2,
        aspect: 'landscape',
        featured: true,
        tape: 'blush',
      },
      {
        id: 'p-2025-12-17-1',
        src: '/photos/2025-12-17-memory-1.jpg',
        date: '2025-12-17',
        displayDate: '17 December 2025',
        caption: 'Glowing evening lights after a full day out.',
        note: 'Quietly happy just to still be standing there together.',
        rotation: 1.4,
        aspect: 'landscape',
        featured: false,
        tape: 'lavender',
      },
      {
        id: 'p-2025-12-17-2',
        src: '/photos/2025-12-17-memory-2.jpg',
        date: '2025-12-17',
        displayDate: '17 December 2025',
        caption: 'A glance that says more than a hundred words.',
        note: 'Under that soft winter sky.',
        rotation: -2.9,
        aspect: 'landscape',
        featured: false,
        tape: 'blush',
      },
      {
        id: 'p-2026-02-13',
        src: '/photos/2026-02-13-memory.jpg',
        date: '2026-02-13',
        displayDate: '13 February 2026',
        caption: 'All dressed up, and I still only saw you.',
        note: 'One of those smiles I remember instantly.',
        rotation: 1.9,
        aspect: 'portrait',
        featured: false,
        tape: 'lavender',
      },
      {
        id: 'p-2026-02-17',
        src: '/photos/2026-02-17-memory.jpg',
        date: '2026-02-17',
        displayDate: '17 February 2026',
        caption: 'Grace, stillness, and a night worth keeping.',
        note: 'Saved straight to the keepsake shelf.',
        rotation: -1.7,
        aspect: 'portrait',
        featured: false,
        tape: 'blush',
      },
      {
        id: 'p-2026-11-10-1',
        src: '/photos/2026-11-10-memory-1.jpg',
        date: '2026-11-10',
        displayDate: '10 November 2026',
        caption: 'Clear skies, calm air, right next to you.',
        note: 'No filter needed for a day like this.',
        rotation: 2.3,
        aspect: 'portrait',
        featured: false,
        tape: 'lavender',
      },
      {
        id: 'p-2026-11-10-2',
        src: '/photos/2026-11-10-memory-2.jpg',
        date: '2026-11-10',
        displayDate: '10 November 2026',
        caption: 'Golden hour on an open road.',
        note: 'Warm light and a moment I hope stays close.',
        rotation: -2.0,
        aspect: 'portrait',
        featured: true,
        tape: 'blush',
      },
      {
        id: 'p-snap-square',
        src: '/photos/snapchat-square.jpg',
        date: null,
        displayDate: 'Saved keepsake',
        caption: 'Holding on — gentle, simple, and steady.',
        note: 'Quiet moments often mean the most.',
        rotation: 1.7,
        aspect: 'square',
        featured: false,
        tape: 'lavender',
      },
      {
        id: 'p-snap-portrait',
        src: '/photos/snapchat-portrait.jpg',
        date: null,
        displayDate: 'Saved keepsake',
        caption: 'Soft light and a calm little corner with you.',
        note: 'One more memory I never wanted to lose.',
        rotation: -2.5,
        aspect: 'portrait',
        featured: false,
        tape: 'blush',
      },
    ],
    continueButton: 'Open five folded notes',
  },

  // ── Chapter 5 — The Little Things (5 folded handwritten notes) ─────────────
  littleThings: {
    eyebrow: 'Chapter Five',
    heading: 'Five notes for five years',
    subline: 'Each folded note holds a quiet thought from one year since we first talked. Tap to unfold.',
    notes: [
      {
        id: 'note-1',
        roman: 'I',
        yearLabel: 'Year One · 2021–2022',
        topic: 'Our conversations',
        body: "It started so simply on 24 December 2021, without any grand plan or expectation. Somehow, talking to you quickly became the easiest and warmest part of my day — the place I looked forward to returning to.",
        signoff: 'Always glad we spoke.',
      },
      {
        id: 'note-2',
        roman: 'II',
        yearLabel: 'Year Two · 2022–2023',
        topic: 'The memories we created',
        body: "Slowly, conversations turned into shared moments and saved frames. Even the simplest photographs from those days still feel full of warmth, like tiny bookmarks I never want to lose.",
        signoff: 'Worth keeping close.',
      },
      {
        id: 'note-3',
        roman: 'III',
        yearLabel: 'Year Three · 2023–2024',
        topic: "The way we've grown",
        body: "Five years is a long time to keep growing alongside someone. Through quiet days, changing routines, and moments that tested us, knowing you has quietly shaped the way I see care, patience, and effort.",
        signoff: 'Grateful to witness it.',
      },
      {
        id: 'note-4',
        roman: 'IV',
        yearLabel: 'Year Four · 2024–2025',
        topic: 'The little things I appreciate about you',
        body: "It's never just the big occasions with you — it's your candid laughter, the honesty in how you feel, the warmth you bring into ordinary afternoons, and how unmistakably yourself you always are.",
        signoff: 'More than I say aloud.',
      },
      {
        id: 'note-5',
        roman: 'V',
        yearLabel: 'Year Five · 2025–2026',
        topic: "Everything I've learned from knowing you",
        body: "Knowing you has taught me that love isn't proven only in celebration — it shows up in how gently we listen when things feel heavy, how honestly we apologize, and how thoughtfully we protect each other's peace.",
        signoff: 'Still learning, sincerely.',
      },
    ],
    continueButton: 'One quiet wish before the letter',
  },

  // ── Chapter 6 — If I Could Turn Back Time ──────────────────────────────────
  turnBackTime: {
    eyebrow: 'Chapter Six',
    heading: 'If I could return to that moment...',
    lines: [
      'I would listen more patiently.',
      'I would think before speaking.',
      'I would try harder to understand your feelings.',
      'I would handle our disagreements with more care.',
    ],
    closing: 'I cannot change yesterday, but I can choose how I act tomorrow.',
    revealNextLabel: 'Reveal next thought',
    revealAllLabel: 'Show all thoughts',
    continueButton: 'Open my letter to you',
  },

  // ── Chapter 7 — My Letter to You ───────────────────────────────────────────
  letter: {
    eyebrow: 'Chapter Seven',
    heading: 'My letter to you',
    sealHint: 'Tap the wax seal to unfold the letter',
    openButton: 'Unfold my letter',
    salutation: 'Dear Sam,',
    paragraphs: [
      'Five years ago, on this very date, we talked for the first time. It was an ordinary conversation then, but somehow, that ordinary day became one of the most meaningful dates in my life.',
      "Today, before celebrating those five years, I want to acknowledge that I've upset you. I'm sorry for my part in what happened. I don't want the good memories we've shared to become a reason for overlooking how you feel right now.",
      'This little website is my way of remembering the conversations, photographs, laughter and moments that have made these years special.',
      "Thank you for being a part of my story and for all the memories we've made since that first hello.",
      'I know that words and gestures mean little without actions. I want to listen better, communicate more thoughtfully and handle our disagreements with greater care.',
      "You don't have to forgive me tonight, and you don't have to pretend everything is okay just because today is special. Take whatever time you need.",
      'Happy five years since we first got to know each other.',
    ],
    closingLine: 'With love,',
    signature: 'Satyam',
    continueButton: 'Turn to the final page',
  },

  // ── Chapter 8 — The Finale ─────────────────────────────────────────────────
  finale: {
    eyebrow: '24 December 2026',
    heading: 'Happy five years of knowing you.',
    subtitle: '24 December 2021 — the day that started our story.',
    finalMessage: "Whenever you're ready, I'd love to talk and listen.",
    choices: {
      ready: {
        label: "I'm ready to talk",
        responseTitle: 'Thank you for letting me hear you, Sam.',
        responseBody:
          'Whenever you feel comfortable sending a text or calling, I am here to listen patiently — no rushing, no excuses. (This page does not send or record your choice.)',
      },
      needTime: {
        label: 'I need a little more time',
        responseTitle: 'Take all the time you need, Sam.',
        responseBody:
          "Your pace matters more than any date on the calendar. I respect your space, and I'll be here whenever you're ready. (This page does not send or record your choice.)",
      },
    },
    replayLabel: 'Replay our story',
    galleryLabel: 'Revisit our photos',
  },
};
