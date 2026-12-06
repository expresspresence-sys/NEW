"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCw, X } from "lucide-react";
import { GiftBoxData } from "@/config/musicCatalog";

interface GiftBoxSlideshowModalProps {
  box: GiftBoxData | null;
  onClose: () => void;
}

export function GiftBoxSlideshowModal({
  box,
  onClose,
}: GiftBoxSlideshowModalProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setSlideIdx(0);
    setFlipped(false);
  }, [box?.id]);

  // Synchronized slideshow (4.5s per photo), pauses when photo is flipped/stopped
  useEffect(() => {
    if (!box || flipped) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % box.photos.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [box, flipped]);

  if (!box) return null;

  const currentPhoto = box.photos[slideIdx] || box.photos[0];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-50 bg-[#080308] flex flex-col justify-between select-none"
      >
        {/* Top Progress Bars & Close */}
        <div className="relative z-20 px-4 pt-4 sm:px-8 sm:pt-6 flex items-center gap-4">
          <div className="flex-1 flex gap-1.5">
            {box.photos.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSlideIdx(idx);
                  setFlipped(false);
                }}
                className="h-1 flex-1 rounded-full bg-white/20 overflow-hidden"
                aria-label={`Photo ${idx + 1}`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    idx < slideIdx
                      ? "w-full bg-rose-200"
                      : idx === slideIdx
                      ? "w-full bg-gradient-to-r from-rose-300 to-amber-200"
                      : "w-0"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition shrink-0"
            aria-label="Close gift box"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Fullscreen Photo Stage — Tap to Stop & Flip for Second Quote (Music keeps playing) */}
        <div
          className="relative flex-1 flex items-center justify-center overflow-hidden px-4 py-6 cursor-pointer"
          style={{ perspective: "1200px" }}
          onClick={() => setFlipped((f) => !f)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${box.id}-${slideIdx}`}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-md w-full flex items-center justify-center"
            >
              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative w-full aspect-[4/5] max-h-[68dvh]"
              >
                {/* Front: Photo */}
                <div
                  style={{ backfaceVisibility: "hidden" }}
                  className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.85)] border border-white/15"
                >
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.quote}
                    draggable={false}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Back: Flipped Second Quote */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className="absolute inset-0 rounded-2xl bg-[#190914] border border-amber-200/35 p-8 flex flex-col items-center justify-center text-center shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
                >
                  <RotateCw className="w-5 h-5 text-amber-200/70 mb-4" />
                  <p className="font-serif italic text-2xl sm:text-3xl text-rose-50 leading-relaxed">
                    “{currentPhoto.flipQuote}”
                  </p>
                  <span className="mt-6 text-[10px] uppercase tracking-[0.25em] text-amber-200/70">
                    Tap again to resume slideshow
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Quote & Flip Hint */}
        <div className="relative z-20 px-6 pb-8 text-center">
          <p className="font-serif italic text-lg sm:text-2xl text-rose-50 max-w-xl mx-auto">
            “{flipped ? currentPhoto.flipQuote : currentPhoto.quote}”
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-white/45">
            {flipped
              ? "Paused & Flipped · Tap to flip back & resume"
              : "Tap photo to pause & flip for secret quote · Music continues"}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
