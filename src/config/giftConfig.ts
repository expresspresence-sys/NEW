import { ThemeId } from "./themes";
import { PRANAVI_PHOTOS } from "./pranaviMedia";

export interface MemoryItem {
  id: string;
  title: string;
  date: string;
  caption: string;
  hiddenNote: string;
  /** Drop a photo in public/assets/photos/ and set e.g. "/assets/photos/mem1.jpg". Leave empty for built-in artwork. */
  imageUrl?: string;
  gradient: string;
  emoji: string;
}

export interface OpenWhenCard {
  id: string;
  label: string;
  icon: string;
  title: string;
  message: string;
}

export interface IslandStop {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  position: [number, number, number];
  type: "arch" | "frames" | "cake" | "lantern" | "gift" | "wheel" | "balloon";
  content: string;
}

export const GIFT_CONFIG = {
  // === WHO & OCCASION ===
  recipientName: "Pranavi",
  senderName: "Yours Always",
  occasionLabel: "A Special Day",
  tagline: "కొన్ని బంధాలకు పేర్లు అవసరం లేదు — you are simply home to my soul.",
  defaultTheme: "midnight-rose" as ThemeId,

  // === OPTIONAL PASSWORD LOCK ===
  password: {
    enabled: false, // Set to true when you want a secret password gate
    code: "forever",
    hint: "A word that means everything to us",
  },

  // === BACKGROUND IMAGES (drop files in public/assets/backgrounds/) ===
  backgrounds: {
    entranceImage: "/assets/backgrounds/pranavi-bg.jpg",
    hubImage: "/assets/backgrounds/pranavi-bg.jpg",
    heroImage: "/assets/backgrounds/pranavi-bg.jpg",
    storyBg: "/assets/photos/pranavi/Snapchat-1243326176.jpg",
    universeBg: "/assets/photos/pranavi/Snapchat-1325624071.jpg",
    replyBg: "/assets/photos/pranavi/Snapchat-1243326176.jpg",
  },

  // === STORY COVERS (Hub Chapter I, II, III) ===
  storyCovers: {
    story1: "/assets/photos/pranavi/Snapchat-133619911.jpg",
    story2: "/assets/photos/pranavi/Snapchat-1236099420.jpg",
    story3: "/assets/photos/pranavi/Snapchat-2035837708.jpg",
  },

  // === CURATED 10 BEST PHOTOS FOR VAULT ===
  curatedVaultPhotos: PRANAVI_PHOTOS.slice(0, 10),

  // === AUDIO & SONG (drop MP3s in public/assets/audio/) ===
  audio: {
    /** Background music MP3 path (e.g. "/assets/audio/bg-music.mp3"). Leave empty for built-in ambient music. */
    backgroundTrackUrl: "",
    backgroundTrackTitle: "Starlit Melody (Ambient)",
    /** Personal voice note MP3 path (e.g. "/assets/audio/voice-note.mp3"). Leave empty to use built-in spoken/melody card. */
    voiceNoteUrl: "",
    voiceNoteTranscript:
      "Hey Pranavi — మాటలతో చెప్పలేనిది కొన్నిసార్లు ఇలా చూపించాలనిపించింది. No matter how fast life moves or how many years pass, you will always have me in your corner, silently cheering louder than anyone else.",
    /** Optional YouTube video ID for "Our Song" (e.g. "dQw4w9WgXcQ" or your favourite song's ID) */
    ourSongTitle: "Our Special Song",
    ourSongArtist: "Press play to listen together",
    ourSongYoutubeId: "",
  },

  // === LIVE FRIENDSHIP TIMER (Increasing since Nov 2023) ===
  countdown: {
    label: "Our journey since November 2023",
    targetDateIso: "2023-11-01T00:00:00",
    togetherSinceIso: "2023-11-01T00:00:00",
  },

  // === MODE 1: STORY / VIDEO BOOK CHAPTERS (like Matt's Birthday Story) ===
  story: {
    coverTitle: "A Story Made Just for You",
    coverSubtitle: "కొన్ని జ్ఞాపకాలు ఎప్పటికీ పాతవి కావు — some bonds only grow deeper with time.",
    coverClosing: "Here is to every unspoken laugh and every mile ahead together.",
    letterTitle: "A Letter From My Heart",
    letterBody:
      "నువ్వు పక్కన ఉంటే చాలు, ఎంత పెద్ద కష్టమైనా చిన్నదిగా అనిపిస్తుంది. Thank you for being the person I can be completely unfiltered with — no masks, no pretending, just pure trust and endless laughter.",
    specialTitle: "Why You Matter So Much",
    specialPoints: [
      "మాటలు లేకపోయినా నా మనసులో ఏముందో నువ్వు ఇట్టే అర్థం చేసుకుంటావు.",
      "Even on my quietest or hardest days, one conversation with you resets everything.",
      "ఎన్ని ఏళ్లు గడిచినా, మన పిచ్చి నవ్వులు, అర్ధరాత్రి కబుర్లు ఎప్పటికీ మారవు.",
    ],
    wishTitle: "A Wish for You",
    wishBody:
      "నీ జీవితంలో ప్రతి ఉదయం చిరునవ్వుతో మొదలవ్వాలని, నువ్వు కోరుకున్న ప్రతి కల నిజమవ్వాలని మనస్ఫూర్తిగా కోరుకుంటున్నాను. Stay fearless, stay soft, and never dim your light.",
    secretTitle: "One Little Secret",
    secretReveal:
      "Whenever you feel like escaping the noise, one call is all it takes — next treat & long drive is always on me!",
  },

  // === MODE 2: MULTI-PAGE PARCHMENT LETTER ===
  letterPages: [
    "Pranavi, సాధారణంగా ఒక చిన్న మెసేజ్ పంపితే అది చాట్‌లో ఎక్కడో పోతుంది. అందుకే నువ్వు ఎప్పుడు గుర్తొచ్చినా మళ్ళీ ఓపెన్ చేసి చూసుకునేలా ఈ చిన్న ప్రపంచాన్ని నీ కోసం చేశాను.",
    "There is something rare about the comfort you bring. Whether we talk for three hours straight or sit in total silence, it never feels forced — it just feels effortless.",
    "కష్టమైన రోజుల్లో ధైర్యం చెప్పడానికి, సంతోషమైన రోజుల్లో నాకంటే ఎక్కువగా నవ్వడానికి నువ్వు ఎప్పుడూ ముందుంటావు. That kind of loyalty isn't common, and I never take it for granted.",
    "ఎన్ని మైళ్ల దూరం ఉన్నా, ఎన్ని సంవత్సరాలు గడిచినా, మన మధ్య ఉన్న ఈ నమ్మకం ఎప్పటికీ ఇలాగే ఉంటుంది. Two years or twenty years from now, you'll still have me in your corner.",
    "Always rooting for your happiness, always grateful our paths crossed. Here's to forever having each other's backs! ❤️",
  ],

  // === REASONS CAROUSEL ===
  reasons: [
    "నీ నవ్వు చూస్తే చాలు — the heaviest day turns light in a second.",
    "You understand my silence even before I find the words to explain it.",
    "మన పిచ్చి జోకులు, అర్ధరాత్రి కబుర్లు — nobody else on earth would ever get them.",
    "No matter how busy life gets, we always pick up right where we left off.",
    "నువ్వు నా జీవితంలో ఉండటం నాకు దొరికిన అతి పెద్ద అదృష్టం.",
  ],

  // === MEMORIES (used across Story Mode, Universe Grid & 3D Island) ===
  memories: [
    {
      id: "m1",
      title: "01",
      date: "Silly Fights",
      caption: "We fight like kids and make up before the next meme.",
      hiddenNote: "ఎంత అలిగినా, నీతో మాట్లాడకుండా ఒక్క రోజు కూడా ఉండలేను.",
      imageUrl: PRANAVI_PHOTOS[3] || "",
      gradient: "from-rose-500/40 via-amber-400/20 to-purple-600/40",
      emoji: "🌅",
    },
    {
      id: "m2",
      title: "02",
      date: "Nonstop Trolling",
      caption: "Roasting each other is literally our love language.",
      hiddenNote: "నిన్ను ఆటపట్టించడంలో ఉన్న ఆనందం ఇంకేంట్లోనూ ఉండదు.",
      imageUrl: PRANAVI_PHOTOS[4] || "",
      gradient: "from-amber-500/40 via-orange-400/20 to-rose-600/40",
      emoji: "✨",
    },
    {
      id: "m3",
      title: "03",
      date: "Emotional Anchor",
      caption: "You show up when it matters, without ever needing to be asked.",
      hiddenNote: "బాధలో ఉన్నప్పుడు నీ ఒక్క మాట చాలు — మళ్ళీ ధైర్యం వస్తుంది.",
      imageUrl: PRANAVI_PHOTOS[5] || "",
      gradient: "from-cyan-500/40 via-teal-400/20 to-indigo-600/40",
      emoji: "😂",
    },
    {
      id: "m4",
      title: "04",
      date: "Unfiltered Trust",
      caption: "Zero pretending, zero judgment — just us being completely real.",
      hiddenNote: "నీ దగ్గర నా నిజమైన స్వభావంతో ఉండగలను అనేదే నాకు పెద్ద ఊరట.",
      imageUrl: PRANAVI_PHOTOS[6] || "",
      gradient: "from-violet-500/40 via-fuchsia-400/20 to-rose-600/40",
      emoji: "☕",
    },
    {
      id: "m5",
      title: "05",
      date: "Same Team",
      caption: "Even when the whole day goes wrong, one call fixes the mood.",
      hiddenNote: "లోకం అంతా ఒకవైపు ఉన్నా, నువ్వు నా వైపు ఉంటావని తెలుసు.",
      imageUrl: PRANAVI_PHOTOS[7] || "",
      gradient: "from-pink-500/40 via-emerald-400/20 to-cyan-600/40",
      emoji: "🎂",
    },
    {
      id: "m6",
      title: "06",
      date: "Since Nov 2023",
      caption: "Years will pass, but our chaos and loyalty stay permanent.",
      hiddenNote: "మన స్నేహం ఇలాగే జీవితాంతం నిలిచిపోవాలి.",
      imageUrl: PRANAVI_PHOTOS[8] || "",
      gradient: "from-amber-400/40 via-yellow-500/20 to-zinc-800/60",
      emoji: "📸",
    },
  ] as MemoryItem[],

  // === PLAY ZONE MINI-GAMES ===
  balloonMessages: [
    "You are one in a million 🎈",
    "Thank you for being so real 💛",
    "Free hug redeemable anytime 🫂",
    "Your smile lights up every room ✨",
    "I'm proud of everything you've overcome 🌟",
    "Let's plan a spontaneous trip soon 🗺️",
    "You deserve all the cake today 🎂",
    "Forever grateful our paths crossed ❤️",
  ],
  spinPrizes: [
    "Dinner of Your Choice 🍝",
    "1 Free Coffee & Dessert Date ☕",
    "Movie Night — You Pick 🎬",
    "10-Minute Back/Shoulder Massage 💆",
    "A Handwritten Love Letter 💌",
    "Win Any Argument Pass 🎟️",
  ],
  scratchReward: {
    headline: "VIP Adventure Pass Unlocked!",
    detail: "Redeemable for one full day planned completely around your favorite food, music, and places.",
  },

  // === OPEN WHEN / COMFORT CARDS ===
  openWhenCards: [
    {
      id: "moon",
      label: "Open when you can't sleep",
      icon: "🌙",
      title: "Under the Same Sky",
      message:
        "నిద్ర రాని రాత్రుల్లో ఒక్కసారి గుర్తుచేసుకో — you are never walking through anything alone. Take a deep breath, put your phone down, and rest easy.",
    },
    {
      id: "rose",
      label: "Open when you miss our talks",
      icon: "🌹",
      title: "One Text Away",
      message:
        "మనం మాట్లాడుకోని రోజు కూడా నా ఆలోచనల్లో నీ స్థానం మారదు. Call or text anytime — I'm always just one ring away.",
    },
    {
      id: "wings",
      label: "Open when life feels heavy",
      icon: "🕊️",
      title: "You've Got This",
      message:
        "ఎన్ని తుఫానులు వచ్చినా నువ్వు తట్టుకుని నిలబడ్డావు. Even when you feel tired, remember I'm standing right behind you holding your back.",
    },
    {
      id: "sun",
      label: "Open when you need a laugh",
      icon: "☀️",
      title: "Instant Replay",
      message:
        "మనం ఆపలేక నవ్వుకున్న ఆ రోజులు గుర్తున్నాయా? Anytime the world gets too serious, remember we still have a lifetime of dumb jokes left.",
    },
    {
      id: "star",
      label: "Open when you doubt yourself",
      icon: "⭐",
      title: "Through My Eyes",
      message:
        "నా కళ్ళతో నిన్ను ఒకసారి చూడు — your kindness, your strength, your heart. నువ్వు అనుకున్నదానికంటే ఎంతో గొప్పదానివి.",
    },
    {
      id: "heart",
      label: "Open after we argue",
      icon: "💌",
      title: "Always Same Team",
      message:
        "చిన్న గొడవలు సహజమే, కానీ నీకంటే ఏ వాదనా పెద్దది కాదు. No matter how stubborn we get, we stay on the same team — till the very end.",
    },
  ] as OpenWhenCard[],

  // === FUTURE LETTER ===
  futureLetter: {
    unlockDateIso: "2027-01-01T00:00:00",
    title: "A Note From the Past",
    message:
      "భవిష్యత్తులో ఎప్పుడైనా నువ్వు ఇది మళ్ళీ చదివితే, అప్పటికీ మనం ఇలాగే నవ్వుకుంటూ, ఒకరికొకరం తోడుగా ఉన్నామని ఆశిస్తున్నాను. Till the very end!",
  },

  // === MODE 3: 3D FIREFLY ISLAND STOPS ===
  islandStops: [
    {
      id: "arch",
      title: "Welcome Arch",
      subtitle: "Your private little island",
      emoji: "🏝️",
      position: [0, 0.5, 9],
      type: "arch",
      content: "Welcome! Walk around with the joystick or WASD, or tap 'Next Stop' to tour every surprise on this island.",
    },
    {
      id: "frames",
      title: "Memory Frames",
      subtitle: "Floating moments in 3D",
      emoji: "🖼️",
      position: [-6.5, 0.5, 4],
      type: "frames",
      content: "Every frame here holds a favorite memory we've shared — and there's plenty of room on this island for dozens more.",
    },
    {
      id: "cake",
      title: "The Celebration Cake",
      subtitle: "Make a wish & blow the candles",
      emoji: "🎂",
      position: [-5.5, 0.5, -4],
      type: "cake",
      content: "Close your eyes, make a big wish, and tap the button below to blow out the glowing candles!",
    },
    {
      id: "lantern",
      title: "Lantern Letter",
      subtitle: "Glowing words under the sky",
      emoji: "🏮",
      position: [0, 0.5, -7.5],
      type: "lantern",
      content: "Thank you for being my favorite person to talk to, laugh with, and dream beside. Never forget how bright your light is.",
    },
    {
      id: "gift",
      title: "Secret Gift Box",
      subtitle: "Tap to unwrap a surprise",
      emoji: "🎁",
      position: [6, 0.5, -3.5],
      type: "gift",
      content: "You unlocked a surprise promise: one spontaneous weekend getaway or dinner date, completely planned by me!",
    },
    {
      id: "wheel",
      title: "Adventure Wheel",
      subtitle: "Spin for our next plan",
      emoji: "🎡",
      position: [6.5, 0.5, 4.5],
      type: "wheel",
      content: "Spin the island wheel to pick what we're doing together next!",
    },
    {
      id: "balloon",
      title: "Hot Air Balloon Finale",
      subtitle: "Launch fireworks into the night",
      emoji: "🎈",
      position: [0, 0.5, 0],
      type: "balloon",
      content: "Launch the celebration fireworks and watch the sky light up just for you!",
    },
  ] as IslandStop[],
};
