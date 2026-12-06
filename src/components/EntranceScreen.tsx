"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { Lock, Volume2, VolumeX } from "lucide-react";
import { GIFT_CONFIG } from "@/config/giftConfig";
import { ThemeConfig } from "@/config/themes";
import { soundEngine } from "@/lib/soundEngine";
import { BlurText } from "./reactbits/BlurText";

interface EntranceScreenProps {
  theme: ThemeConfig;
  onEnter: (withSound: boolean) => void;
}

export function EntranceScreen({ theme, onEnter }: EntranceScreenProps) {
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [unlocked, setUnlocked] = useState(!GIFT_CONFIG.password.enabled);
  const [opening, setOpening] = useState(false);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      passwordInput.trim().toLowerCase() ===
      GIFT_CONFIG.password.code.trim().toLowerCase()
    ) {
      setUnlocked(true);
      setPasswordError("");
      soundEngine.playChime("unlock");
    } else {
      setPasswordError("Not quite right — check the hint below.");
    }
  };

  const handleOpen = (withSound: boolean) => {
    setOpening(true);
    setTimeout(() => {
      onEnter(withSound);
    }, 420);
    try {
      if (withSound) {
        soundEngine.playChime("celebrate");
      }
      confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.55 },
      });
    } catch {
      // Ignore restricted mobile browser errors
    }
  };

  return (
    <div className="relative z-10 min-h-[100dvh] w-full flex flex-col items-center justify-center px-6 py-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={opening ? { opacity: 0, scale: 1.05 } : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg"
      >
        <p className="text-[11px] uppercase tracking-[0.35em] text-rose-200/80 mb-5">
          {GIFT_CONFIG.occasionLabel} &middot; Private Keepsake
        </p>

        <h1 className="font-serif text-5xl sm:text-7xl font-normal tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
          <BlurText text={`For ${GIFT_CONFIG.recipientName}`} />
        </h1>

        <p className="mt-4 font-serif italic text-lg sm:text-xl text-rose-100/85">
          from {GIFT_CONFIG.senderName}
        </p>

        {/* Tactile Wax Seal Button */}
        {unlocked && (
          <div className="mt-10 flex flex-col items-center">
            <motion.button
              whileHover={{ scale: 1.06, rotate: 2 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => handleOpen(true)}
              className="group relative w-28 h-28 rounded-full flex items-center justify-center shadow-[0_14px_45px_rgba(0,0,0,0.65)] cursor-pointer"
              style={{
                background:
                  "radial-gradient(circle at 32% 30%, #e11d48, #881337 70%, #4c0519)",
              }}
              aria-label="Open your gift with sound"
            >
              <span className="absolute inset-2 rounded-full border border-rose-200/35" />
              <span className="font-serif italic text-sm text-rose-50 tracking-wide">
                Tap to Open
              </span>
            </motion.button>

            <button
              onClick={() => handleOpen(true)}
              className={`mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs uppercase tracking-[0.18em] font-semibold shadow-xl transition hover:scale-[1.03] active:scale-95 ${theme.buttonBg} ${theme.buttonText}`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Enter With Music</span>
            </button>

            <button
              onClick={() => handleOpen(false)}
              className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-white/55 hover:text-white/90 transition"
            >
              <VolumeX className="w-3 h-3" />
              <span>Enter Silently</span>
            </button>
          </div>
        )}

        {!unlocked && (
          <form onSubmit={handleUnlock} className="mt-8 max-w-xs mx-auto space-y-3 text-left">
            <div className="flex items-center justify-center gap-2 text-xs text-white/70">
              <Lock className="w-3.5 h-3.5" />
              <span>Hint: {GIFT_CONFIG.password.hint}</span>
            </div>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Enter secret word..."
              className="w-full rounded-full bg-black/50 border border-white/25 px-5 py-3 text-center text-sm text-white placeholder-white/40 focus:outline-none focus:border-rose-300/60"
            />
            {passwordError && (
              <p className="text-xs text-center text-rose-300">{passwordError}</p>
            )}
            <button
              type="submit"
              className={`w-full rounded-full py-3 text-xs uppercase tracking-[0.18em] font-semibold shadow-lg transition hover:brightness-110 ${theme.buttonBg} ${theme.buttonText}`}
            >
              Unlock
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
