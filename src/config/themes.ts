export type ThemeId =
  | "midnight-rose"
  | "golden-hour"
  | "ocean-dream"
  | "lavender-galaxy"
  | "candy-pop"
  | "classic-gold";

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  tagline: string;
  emoji: string;
  bgGradient: string;
  cardBg: string;
  cardBorder: string;
  accent: string;
  accentText: string;
  buttonBg: string;
  buttonText: string;
  textPrimary: string;
  textMuted: string;
  particleColor: string;
  glowColor: string;
  islandSkyDay: number;
  islandSkyNight: number;
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  "midnight-rose": {
    id: "midnight-rose",
    name: "Midnight Rose",
    tagline: "Rose pink and gold under a starry night",
    emoji: "🌹",
    bgGradient: "from-[#120612] via-[#260b1d] to-[#0c0510]",
    cardBg: "bg-white/[0.06] backdrop-blur-xl",
    cardBorder: "border-rose-300/20",
    accent: "#fb7185",
    accentText: "text-rose-300",
    buttonBg: "bg-gradient-to-r from-rose-500 to-amber-400",
    buttonText: "text-slate-950",
    textPrimary: "text-rose-50",
    textMuted: "text-rose-200/75",
    particleColor: "#fda4af",
    glowColor: "rgba(251, 113, 133, 0.35)",
    islandSkyDay: 0x3b1d36,
    islandSkyNight: 0x100614,
  },
  "golden-hour": {
    id: "golden-hour",
    name: "Golden Hour",
    tagline: "Warm amber and peach, like a sunset glow",
    emoji: "🌅",
    bgGradient: "from-[#1d1007] via-[#381a0a] to-[#120904]",
    cardBg: "bg-amber-50/[0.07] backdrop-blur-xl",
    cardBorder: "border-amber-300/25",
    accent: "#fbbf24",
    accentText: "text-amber-300",
    buttonBg: "bg-gradient-to-r from-amber-400 to-orange-400",
    buttonText: "text-slate-950",
    textPrimary: "text-amber-50",
    textMuted: "text-amber-200/75",
    particleColor: "#fcd34d",
    glowColor: "rgba(251, 191, 36, 0.35)",
    islandSkyDay: 0x5c3018,
    islandSkyNight: 0x180d06,
  },
  "ocean-dream": {
    id: "ocean-dream",
    name: "Ocean Dream",
    tagline: "Teal and aqua with drifting sea-glass light",
    emoji: "🌊",
    bgGradient: "from-[#041821] via-[#082f3d] to-[#031018]",
    cardBg: "bg-cyan-50/[0.06] backdrop-blur-xl",
    cardBorder: "border-cyan-300/20",
    accent: "#22d3ee",
    accentText: "text-cyan-300",
    buttonBg: "bg-gradient-to-r from-cyan-400 to-teal-300",
    buttonText: "text-slate-950",
    textPrimary: "text-cyan-50",
    textMuted: "text-cyan-200/75",
    particleColor: "#67e8f9",
    glowColor: "rgba(34, 211, 238, 0.35)",
    islandSkyDay: 0x0e4d64,
    islandSkyNight: 0x04131c,
  },
  "lavender-galaxy": {
    id: "lavender-galaxy",
    name: "Lavender Galaxy",
    tagline: "Deep purple and violet among the stars",
    emoji: "🌌",
    bgGradient: "from-[#110824] via-[#221147] to-[#0a0416]",
    cardBg: "bg-violet-50/[0.07] backdrop-blur-xl",
    cardBorder: "border-violet-300/25",
    accent: "#c084fc",
    accentText: "text-violet-300",
    buttonBg: "bg-gradient-to-r from-violet-400 to-fuchsia-400",
    buttonText: "text-slate-950",
    textPrimary: "text-violet-50",
    textMuted: "text-violet-200/75",
    particleColor: "#d8b4fe",
    glowColor: "rgba(192, 132, 252, 0.35)",
    islandSkyDay: 0x2d1b54,
    islandSkyNight: 0x0b051a,
  },
  "candy-pop": {
    id: "candy-pop",
    name: "Candy Pop",
    tagline: "Bubblegum pink and mint with joyful confetti",
    emoji: "🍬",
    bgGradient: "from-[#240a1e] via-[#34112e] to-[#0f1f24]",
    cardBg: "bg-pink-50/[0.08] backdrop-blur-xl",
    cardBorder: "border-pink-300/25",
    accent: "#f472b6",
    accentText: "text-pink-300",
    buttonBg: "bg-gradient-to-r from-pink-400 to-emerald-300",
    buttonText: "text-slate-950",
    textPrimary: "text-pink-50",
    textMuted: "text-pink-200/80",
    particleColor: "#6ee7b7",
    glowColor: "rgba(244, 114, 182, 0.38)",
    islandSkyDay: 0x4b1d45,
    islandSkyNight: 0x17081a,
  },
  "classic-gold": {
    id: "classic-gold",
    name: "Classic Black & Gold",
    tagline: "Understated obsidian with polished champagne gold",
    emoji: "✨",
    bgGradient: "from-[#09090b] via-[#181510] to-[#050506]",
    cardBg: "bg-zinc-900/70 backdrop-blur-xl",
    cardBorder: "border-amber-200/20",
    accent: "#e5c158",
    accentText: "text-amber-200",
    buttonBg: "bg-gradient-to-r from-amber-300 to-yellow-500",
    buttonText: "text-zinc-950",
    textPrimary: "text-zinc-50",
    textMuted: "text-zinc-300/75",
    particleColor: "#fde68a",
    glowColor: "rgba(229, 193, 88, 0.3)",
    islandSkyDay: 0x262118,
    islandSkyNight: 0x080705,
  },
};

export const THEME_LIST = Object.values(THEMES);
