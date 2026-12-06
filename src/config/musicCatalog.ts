import { PRANAVI_PHOTOS } from "./pranaviMedia";

export interface MusicTrack {
  youtubeId: string;
  title: string;
  mood: string;
  startSeconds?: number;
  endSeconds?: number;
}

export interface GiftBoxPhoto {
  src: string;
  quote: string;
  flipQuote: string;
}

export interface GiftBoxData {
  id: string;
  title: string;
  subtitle: string;
  track: MusicTrack;
  photos: GiftBoxPhoto[];
}

export const MUSIC_TRACKS = {
  entrance: {
    youtubeId: "CvyPYt6zo3k",
    title: "Thiruchitrambalam — Soulmates Unite",
    mood: "Warm & Welcoming",
  },
  story1: {
    youtubeId: "3BekUOn2un0",
    title: "Sita Ramam — Emotional Flute",
    mood: "Poetic & Nostalgic",
  },
  story2: {
    youtubeId: "CieWOGV-jeY",
    title: "Premalu — Slowed + Reverb Flute",
    mood: "Dreamy & Heartfelt",
  },
  vinylVoice: {
    youtubeId: "i3YO2rUJ1Aw",
    title: "Special Vinyl Clip",
    mood: "For Pranavi",
    startSeconds: 0,
    endSeconds: 11,
  },
  islandWalk: {
    youtubeId: "VQCkXKAImOw",
    title: "Anirudh — Flute Instrumental",
    mood: "Peaceful Island Breeze",
  },
  islandLantern: {
    youtubeId: "hGr2QGEw-vM",
    title: "Hoyna Hoyna — Emotional Flute",
    mood: "Glowing Words",
  },
  cakeCelebration: {
    youtubeId: "uDUsXJjW8eQ",
    title: "Darling — Celebration BGM",
    mood: "Joyful Celebration",
  },
  fireworksFinale: {
    youtubeId: "Q57nkQVrvxs",
    title: "Celebration Grand Finale",
    mood: "Fireworks & Sky",
  },
  replyCapsule: {
    youtubeId: "5Ah5f9DP2iY",
    title: "Kappaleri Poyachu — A.R. Rahman Flute",
    mood: "Soft Keepsake",
  },
} as const;

export const UNIVERSE_GIFT_BOXES: GiftBoxData[] = [
  {
    id: "box-1",
    title: "Box I",
    subtitle: "",
    track: {
      youtubeId: "0NeY2s8ymBM",
      title: "Alaipayuthey — A.R. Rahman BGM",
      mood: "Pure Magic",
    },
    photos: [
      {
        src: PRANAVI_PHOTOS[9] || PRANAVI_PHOTOS[0],
        quote: "90% roasting each other for no reason, 10% pretending to be mature.",
        flipQuote: "ఎంతలా గేలి చేసుకున్నా, కష్టం వస్తే మొదట నిలబడేది మనమే.",
      },
      {
        src: PRANAVI_PHOTOS[10] || PRANAVI_PHOTOS[1],
        quote: "We argue over the dumbest things and forget why 10 minutes later.",
        flipQuote: "చిన్న గొడవలు సహజమే, కానీ నీతో మాట్లాడకుండా రోజు గడవదు.",
      },
      {
        src: PRANAVI_PHOTOS[11] || PRANAVI_PHOTOS[2],
        quote: "My unpaid therapist and full-time headache — both in one person.",
        flipQuote: "ఎవరు లేకపోయినా నువ్వు ఉంటావనే ధైర్యం చాలు.",
      },
    ],
  },
  {
    id: "box-2",
    title: "Box II",
    subtitle: "",
    track: {
      youtubeId: "rux7oVLS3og",
      title: "Remo — Anirudh Love BGM",
      mood: "Playful & Bright",
    },
    photos: [
      {
        src: PRANAVI_PHOTOS[12] || PRANAVI_PHOTOS[3],
        quote: "Zero filter, zero ego — just pure unfiltered nonsense since Nov 2023.",
        flipQuote: "నీ దగ్గర నటించాల్సిన అవసరం ఎప్పుడూ రాలేదు — అదే మన బలం.",
      },
      {
        src: PRANAVI_PHOTOS[13] || PRANAVI_PHOTOS[4],
        quote: "You act tough, then melt the second someone brings up an emotional memory.",
        flipQuote: "పైకి ఎంత గట్టిగా కనిపించినా, నీ మనసు ఎంత సున్నితమో నాకు తెలుసు.",
      },
      {
        src: PRANAVI_PHOTOS[14] || PRANAVI_PHOTOS[5],
        quote: "Even when we don't talk for days, one text resets everything like zero time passed.",
        flipQuote: "కాలం ఎంత మారినా, మన మధ్య ఉన్న నమ్మకం ఎప్పటికీ మారదు.",
      },
    ],
  },
  {
    id: "box-3",
    title: "Box III",
    subtitle: "",
    track: {
      youtubeId: "xW4Qcwlftuo",
      title: "Sillunu Oru Kadhal BGM",
      mood: "Timeless",
    },
    photos: [
      {
        src: PRANAVI_PHOTOS[15] || PRANAVI_PHOTOS[6],
        quote: "You troll me the hardest, yet defend me the loudest when I'm not in the room.",
        flipQuote: "నా వెనుక ఎప్పుడూ నిలబడే నీకు నా మనస్పూర్తి కృతజ్ఞతలు.",
      },
      {
        src: PRANAVI_PHOTOS[16] || PRANAVI_PHOTOS[7],
        quote: "Half of our chats are serious life advice, the other half is absolute chaos.",
        flipQuote: "బాధలో ఓదార్పు, సంతోషంలో తోడు — రెండూ నువ్వే.",
      },
      {
        src: PRANAVI_PHOTOS[17] || PRANAVI_PHOTOS[8],
        quote: "No matter how dramatic our silly fights get, walking away was never an option.",
        flipQuote: "ఎన్ని సార్లు అలగినా, చివరికి మళ్ళీ కలిసేది మనమే.",
      },
    ],
  },
  {
    id: "box-4",
    title: "Box IV",
    subtitle: "",
    track: {
      youtubeId: "1kZntc-PRrw",
      title: "Minnale — Love BGM",
      mood: "Golden & Dreamy",
    },
    photos: [
      {
        src: PRANAVI_PHOTOS[18] || PRANAVI_PHOTOS[0],
        quote: "You know my worst moods better than I do — and somehow handle them effortlessly.",
        flipQuote: "మాటలు లేకపోయినా నా మౌనాన్ని అర్థం చేసుకునేది నువ్వొక్కదానివే.",
      },
      {
        src: PRANAVI_PHOTOS[19] || PRANAVI_PHOTOS[1],
        quote: "Still waiting for the day you admit I won at least one argument.",
        flipQuote: "నువ్వు గెలిచినా నేను ఓడినా, చివరికి గెలిచేది మన బంధమే.",
      },
      {
        src: PRANAVI_PHOTOS[20] || PRANAVI_PHOTOS[2],
        quote: "Nov 2023 started something I'm grateful for every single day since.",
        flipQuote: "ఈ ప్రయాణం ఇలాగే జీవితాంతం కొనసాగాలని కోరుకుంటున్నాను.",
      },
    ],
  },
];

export const ISLAND_GIFT_BOXES: GiftBoxData[] = [
  {
    id: "island-box-1",
    title: "Box I",
    subtitle: "",
    track: {
      youtubeId: "pTTrUT28S1k",
      title: "Jeans — Romantic BGM",
      mood: "Sweet Nostalgia",
    },
    photos: [
      {
        src: PRANAVI_PHOTOS[21] || PRANAVI_PHOTOS[0],
        quote: "Trolling you is my full-time hobby, and I have zero plans to retire.",
        flipQuote: "నిన్ను ఆటపట్టించకపోతే నాకు రోజు గడవదు.",
      },
      {
        src: PRANAVI_PHOTOS[22] || PRANAVI_PHOTOS[1],
        quote: "Behind all the sarcasm, you are genuinely one of the strongest people I know.",
        flipQuote: "నువ్వు ఎప్పుడూ ధైర్యంగా, సంతోషంగా ఉండాలని నా కోరిక.",
      },
      {
        src: PRANAVI_PHOTOS[23] || PRANAVI_PHOTOS[2],
        quote: "Same team, every season — even when we disagree on literally everything.",
        flipQuote: "ఎన్ని గొడవలు వచ్చినా మన స్నేహం ఎప్పటికీ చెక్కుచెదరదు.",
      },
    ],
  },
  {
    id: "island-box-2",
    title: "Box II",
    subtitle: "",
    track: {
      youtubeId: "gXJXMjkO1U4",
      title: "Valaiyosai — Ilaiyaraaja Evergreen",
      mood: "Evergreen Classic",
    },
    photos: [
      {
        src: PRANAVI_PHOTOS[24] || PRANAVI_PHOTOS[3],
        quote: "If overthinking was a sport, we'd both have gold medals — good thing we balance each other.",
        flipQuote: "భయం వేసిన ప్రతిసారి నీ మాటలే నాకు ధైర్యం.",
      },
      {
        src: PRANAVI_PHOTOS[25] || PRANAVI_PHOTOS[4],
        quote: "One look between us and we both start laughing at the worst possible moment.",
        flipQuote: "మన కళ్ళలో ఉన్న ఆ నవ్వు ఎప్పటికీ ఆరిపోకూడదు.",
      },
      {
        src: PRANAVI_PHOTOS[26] || PRANAVI_PHOTOS[5],
        quote: "Thank you for staying real in a world full of temporary people.",
        flipQuote: "నిజాయితీగా తోడుండే మనుషులు దొరకడం అదృష్టం — నువ్వు అలాంటి దానివి.",
      },
    ],
  },
  {
    id: "island-box-3",
    title: "Box III",
    subtitle: "",
    track: {
      youtubeId: "omJ_MenKWKc",
      title: "Inkem Inkem — Flute Version",
      mood: "Serene Melody",
    },
    photos: [
      {
        src: PRANAVI_PHOTOS[27] || PRANAVI_PHOTOS[6],
        quote: "We've survived bad days, silent phases, and endless teasing — still standing strong.",
        flipQuote: "కాలం మమ్మల్ని ఎంత పరీక్షించినా, మన బంధం ఇంకా బలపడింది.",
      },
      {
        src: PRANAVI_PHOTOS[28] || PRANAVI_PHOTOS[7],
        quote: "You're the first person I want to tell good news to, and the only one I call when things fall apart.",
        flipQuote: "ఆనందమైనా బాధైనా ముందు గుర్తొచ్చే పేరు నీదే.",
      },
      {
        src: PRANAVI_PHOTOS[29] || PRANAVI_PHOTOS[8],
        quote: "Here's to every fight we'll laugh about later and every memory yet to come.",
        flipQuote: "మన కథ ఇప్పుడే మొదలైంది — ముందు ఇంకా ఎన్నో మధుర క్షణాలు ఉన్నాయి.",
      },
    ],
  },
];
