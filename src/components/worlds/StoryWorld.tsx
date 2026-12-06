"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Printer,
  Eye,
} from "lucide-react";
import { GIFT_CONFIG } from "@/config/giftConfig";
import { ThemeConfig } from "@/config/themes";
import { soundEngine } from "@/lib/soundEngine";

interface StoryWorldProps {
  theme: ThemeConfig;
  onBackToHub: () => void;
  onNextWorld: () => void;
}

const TOTAL_CHAPTERS = 7;

export function StoryWorld({ theme, onBackToHub, onNextWorld }: StoryWorldProps) {
  const [chapter, setChapter] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [secretRevealed, setSecretRevealed] = useState(false);

  const mems = GIFT_CONFIG.memories.slice(0, 3);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setChapter((prev) => {
        if (prev >= TOTAL_CHAPTERS - 1) {
          setAutoPlay(false);
          return prev;
        }
        return prev + 1;
      });
    }, 6000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const handleRevealSecret = () => {
    if (!secretRevealed) {
      setSecretRevealed(true);
      soundEngine.playChime("celebrate");
      confetti({ particleCount: 70, spread: 75, origin: { y: 0.6 } });
    }
  };

  return (
    <div className="relative min-h-[100dvh] w-full pt-24 pb-20 px-5 sm:px-8">
      <div className="no-print mx-auto max-w-2xl">
        {/* Progress Bars */}
        <div className="flex gap-1.5 mb-8">
          {Array.from({ length: TOTAL_CHAPTERS }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setChapter(idx);
                setAutoPlay(false);
              }}
              className="h-1 flex-1 rounded-full bg-white/15 overflow-hidden"
              aria-label={`Go to chapter ${idx + 1}`}
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  idx < chapter
                    ? "w-full bg-rose-200"
                    : idx === chapter
                    ? "w-full bg-gradient-to-r from-rose-400 to-amber-200"
                    : "w-0"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Freely Scrollable Chapter Stage (no cramped box) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={chapter}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-[420px] flex flex-col justify-center"
          >
            {/* Chapter 1: Cover */}
            {chapter === 0 && (
              <div className="text-center space-y-6">
                <div className="mx-auto w-56 sm:w-64 aspect-[4/5] rounded-2xl overflow-hidden border border-white/20 shadow-[0_25px_70px_rgba(0,0,0,0.75)]">
                  <img
                    src={GIFT_CONFIG.storyCovers.story1}
                    alt={GIFT_CONFIG.recipientName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.3em] text-rose-200/75">
                    Made with love by {GIFT_CONFIG.senderName}
                  </p>
                  <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-normal text-white">
                    {GIFT_CONFIG.story.coverTitle}
                  </h1>
                  <p className="mt-2 font-serif italic text-xl text-rose-100/85">
                    For {GIFT_CONFIG.recipientName}
                  </p>
                  <p className="mt-4 max-w-md mx-auto text-sm text-white/70 leading-relaxed">
                    {GIFT_CONFIG.story.coverSubtitle} {GIFT_CONFIG.story.coverClosing}
                  </p>
                </div>
              </div>
            )}

            {/* Chapter 2: Letter */}
            {chapter === 1 && (
              <div className="py-8 max-w-xl mx-auto text-center">
                <p className="text-[11px] uppercase tracking-[0.3em] text-rose-200/75 mb-3">
                  Chapter 02
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-white mb-6">
                  {GIFT_CONFIG.story.letterTitle}
                </h2>
                <p className="font-serif italic text-2xl sm:text-3xl leading-relaxed text-rose-50/90">
                  “{GIFT_CONFIG.story.letterBody}”
                </p>
              </div>
            )}

            {/* Chapter 3: Why You Are Special */}
            {chapter === 2 && (
              <div className="py-6 max-w-xl mx-auto w-full">
                <p className="text-[11px] uppercase tracking-[0.3em] text-rose-200/75 text-center mb-2">
                  Chapter 03
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-white text-center mb-8">
                  {GIFT_CONFIG.story.specialTitle}
                </h2>
                <div className="space-y-5">
                  {GIFT_CONFIG.story.specialPoints.map((pt, i) => (
                    <div
                      key={i}
                      className="flex items-baseline gap-4 border-b border-white/10 pb-4"
                    >
                      <span className="font-serif italic text-2xl text-amber-200/85">
                        0{i + 1}.
                      </span>
                      <p className="font-serif text-lg sm:text-xl text-rose-50/90 leading-relaxed">
                        {pt}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Chapters 4, 5, 6: Memories 1-3 */}
            {chapter >= 3 && chapter <= 5 && (
              <div className="max-w-xl mx-auto w-full">
                {(() => {
                  const mem = mems[chapter - 3];
                  return (
                    <>
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-rose-200/75 mb-3">
                        <span>{mem.title}</span>
                        <span>{mem.date}</span>
                      </div>
                      <div className="bg-[#faf5f0] p-3 pb-6 rounded-sm shadow-[0_25px_70px_rgba(0,0,0,0.7)]">
                        <div className="aspect-[16/11] w-full overflow-hidden bg-slate-200">
                          {mem.imageUrl && (
                            <img
                              src={mem.imageUrl}
                              alt={mem.title}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                        <p className="mt-4 font-serif italic text-xl text-slate-800 px-1">
                          {mem.caption}
                        </p>
                        <p className="mt-1 text-xs text-slate-500 px-1">
                          {mem.hiddenNote}
                        </p>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}

            {/* Chapter 7: Wish + One Little Secret */}
            {chapter === 6 && (
              <div className="py-6 max-w-xl mx-auto text-center space-y-8">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.3em] text-rose-200/75 mb-2">
                    Final Chapter
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-white">
                    {GIFT_CONFIG.story.wishTitle}
                  </h2>
                  <p className="mt-4 font-serif italic text-xl text-rose-50/85 leading-relaxed">
                    {GIFT_CONFIG.story.wishBody}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/15">
                  <h3 className="font-serif text-2xl text-amber-200 mb-3">
                    {GIFT_CONFIG.story.secretTitle}
                  </h3>
                  {!secretRevealed ? (
                    <button
                      onClick={handleRevealSecret}
                      className={`inline-flex items-center gap-2 rounded-full py-3 px-7 text-xs uppercase tracking-[0.18em] font-semibold transition hover:scale-[1.03] ${theme.buttonBg} ${theme.buttonText}`}
                    >
                      <Eye className="w-4 h-4" />
                      Tap to Reveal Secret
                    </button>
                  ) : (
                    <p className="font-serif italic text-xl text-amber-100 leading-relaxed">
                      ✨ {GIFT_CONFIG.story.secretReveal}
                    </p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Navigation */}
        <div className="mt-10 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
          <div className="text-[11px] uppercase tracking-[0.22em] text-white/55">
            Story &middot; {chapter + 1} / {TOTAL_CHAPTERS}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAutoPlay((p) => !p)}
              className="flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs text-white/85 hover:bg-white/10 transition"
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Auto-Play</span>
                </>
              )}
            </button>

            <button
              onClick={() => {
                setAutoPlay(false);
                setChapter((c) => Math.max(0, c - 1));
              }}
              disabled={chapter === 0}
              className="p-2.5 rounded-full border border-white/20 text-white hover:bg-white/10 disabled:opacity-25 transition"
              aria-label="Previous chapter"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setAutoPlay(false);
                setChapter((c) => Math.min(TOTAL_CHAPTERS - 1, c + 1));
              }}
              disabled={chapter === TOTAL_CHAPTERS - 1}
              className="p-2.5 rounded-full border border-white/20 text-white hover:bg-white/10 disabled:opacity-25 transition"
              aria-label="Next chapter"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Footer Actions: Road Navigation (Back / Forward) */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={onBackToHub}
              className="rounded-full border border-white/20 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-white/80 hover:bg-white/10 transition"
            >
              ← Journey Road
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-white/80 hover:bg-white/10 transition"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Save PDF</span>
            </button>
          </div>

          <button
            onClick={onNextWorld}
            className={`rounded-full px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold transition ${theme.buttonBg} ${theme.buttonText}`}
          >
            Continue to Story 2 →
          </button>
        </div>
      </div>

      {/* Print-Only 7-Page PDF Book */}
      <div className="print-only text-slate-900 bg-rose-50/40 p-8 space-y-10 w-full max-w-2xl mx-auto">
        <section className="page-break py-16 text-center">
          <h1 className="text-3xl font-bold text-rose-800">
            {GIFT_CONFIG.story.coverTitle}
          </h1>
          <p className="mt-2 text-lg">For {GIFT_CONFIG.recipientName}</p>
          <p className="mt-1 text-sm text-slate-600">
            Made with love by {GIFT_CONFIG.senderName}
          </p>
          <p className="mt-8 text-base">{GIFT_CONFIG.story.coverSubtitle}</p>
          <p className="mt-2 text-sm text-slate-600">{GIFT_CONFIG.story.coverClosing}</p>
        </section>

        <section className="page-break py-12">
          <h2 className="text-2xl font-bold text-rose-800">
            {GIFT_CONFIG.story.letterTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed">{GIFT_CONFIG.story.letterBody}</p>
        </section>

        <section className="page-break py-12">
          <h2 className="text-2xl font-bold text-rose-800">
            {GIFT_CONFIG.story.specialTitle}
          </h2>
          <ol className="mt-4 space-y-3 list-decimal list-inside">
            {GIFT_CONFIG.story.specialPoints.map((p, idx) => (
              <li key={idx} className="text-base">
                {p}
              </li>
            ))}
          </ol>
        </section>

        {mems.map((m) => (
          <section key={m.id} className="page-break py-12">
            <h2 className="text-2xl font-bold text-rose-800">{m.title}</h2>
            <p className="text-xs text-slate-500 mb-3">{m.date}</p>
            {m.imageUrl && (
              <img src={m.imageUrl} alt={m.title} className="w-full max-h-80 object-cover rounded-lg mb-3" />
            )}
            <p className="text-base font-medium">{m.caption}</p>
            <p className="text-sm text-slate-600 mt-1">{m.hiddenNote}</p>
          </section>
        ))}

        <section className="py-12">
          <h2 className="text-2xl font-bold text-rose-800">
            {GIFT_CONFIG.story.wishTitle}
          </h2>
          <p className="mt-3 text-base">{GIFT_CONFIG.story.wishBody}</p>
          <h3 className="mt-8 text-xl font-bold text-rose-800">
            {GIFT_CONFIG.story.secretTitle}
          </h3>
          <p className="mt-2 text-base">{GIFT_CONFIG.story.secretReveal}</p>
        </section>
      </div>
    </div>
  );
}
