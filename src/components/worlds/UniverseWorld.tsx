"use client";

import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Lock,
  Mic,
  Pause,
  Play,
  Unlock,
} from "lucide-react";
import { GIFT_CONFIG, OpenWhenCard } from "@/config/giftConfig";
import {
  GiftBoxData,
  MUSIC_TRACKS,
  MusicTrack,
  UNIVERSE_GIFT_BOXES,
} from "@/config/musicCatalog";
import { GiftBoxSlideshowModal } from "../GiftBoxSlideshowModal";
import { PRANAVI_VIDEOS } from "@/config/pranaviMedia";
import { ThemeConfig } from "@/config/themes";
import { soundEngine } from "@/lib/soundEngine";
import { BlurText } from "../reactbits/BlurText";
import { MiniGames } from "./MiniGames";

interface UniverseWorldProps {
  theme: ThemeConfig;
  onBackToHub: () => void;
  onPrevWorld: () => void;
  onNextWorld: () => void;
  onPlayTrack: (track: MusicTrack, withFade?: boolean) => void;
  isVinylTrackActive?: boolean;
}

export function UniverseWorld({
  theme,
  onBackToHub,
  onPrevWorld,
  onNextWorld,
  onPlayTrack,
  isVinylTrackActive = false,
}: UniverseWorldProps) {
  const [letterPage, setLetterPage] = useState(0);
  const [reasonIdx, setReasonIdx] = useState(0);
  const [flippedMem, setFlippedMem] = useState<Record<string, boolean>>({});
  const [voicePlaying, setVoicePlaying] = useState(false);
  const voiceAudioRef = useRef<HTMLAudioElement | null>(null);
  const [activeCard, setActiveCard] = useState<OpenWhenCard | null>(null);
  const [candlesLit, setCandlesLit] = useState(true);
  const [micListening, setMicListening] = useState(false);
  const [sneakPeek, setSneakPeek] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [openedBoxes, setOpenedBoxes] = useState<Record<string, boolean>>({});
  const [activeBox, setActiveBox] = useState<GiftBoxData | null>(null);
  const vaultPhotos = GIFT_CONFIG.curatedVaultPhotos;

  const handleOpenGiftBox = (box: GiftBoxData) => {
    setOpenedBoxes((prev) => ({ ...prev, [box.id]: true }));
    setActiveBox(box);
    onPlayTrack(box.track, true);
    confetti({ particleCount: 75, spread: 75, origin: { y: 0.6 } });
  };

  const handleCloseGiftBox = () => {
    setActiveBox(null);
    onPlayTrack(MUSIC_TRACKS.story2, true);
  };

  useEffect(() => {
    const id = setInterval(() => {
      setReasonIdx((i) => (i + 1) % GIFT_CONFIG.reasons.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setVoicePlaying(isVinylTrackActive);
  }, [isVinylTrackActive]);

  const toggleVoiceNote = () => {
    if (voicePlaying) {
      setVoicePlaying(false);
      onPlayTrack(MUSIC_TRACKS.story2, true);
    } else {
      setVoicePlaying(true);
      onPlayTrack(MUSIC_TRACKS.vinylVoice, false);
    }
  };

  const blowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setMicListening(false);
    soundEngine.playChime("celebrate");
    confetti({ particleCount: 95, spread: 80, origin: { y: 0.65 } });
  };

  const startMicBlow = async () => {
    if (!candlesLit) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicListening(true);
      const ctx = new AudioContext();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      const check = () => {
        if (!candlesLit) {
          stream.getTracks().forEach((t) => t.stop());
          ctx.close().catch(() => {});
          return;
        }
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        if (avg > 45) {
          stream.getTracks().forEach((t) => t.stop());
          ctx.close().catch(() => {});
          blowCandles();
          return;
        }
        requestAnimationFrame(check);
      };
      check();
    } catch {
      blowCandles();
    }
  };

  const futureUnlocked =
    Date.now() >= new Date(GIFT_CONFIG.futureLetter.unlockDateIso).getTime();

  const polaroidTilts = [
    "-rotate-2",
    "rotate-1",
    "-rotate-1",
    "rotate-2",
    "-rotate-2",
    "rotate-1",
  ];

  return (
    <div className="relative min-h-[100dvh] w-full pt-24 pb-28 px-5 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-24 sm:space-y-32">
        {/* 1. EDITORIAL HERO (No box) */}
        <section className="min-h-[60dvh] flex flex-col items-center justify-center text-center">
          <p className="text-[11px] uppercase tracking-[0.32em] text-rose-200/80 mb-4">
            Hope Your Year Be Amazing
          </p>
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl font-normal tracking-tight text-white">
            <BlurText text={`Happy Birthday, ${GIFT_CONFIG.recipientName}`} />
          </h1>
          <p className="mt-5 max-w-md font-serif italic text-lg sm:text-2xl text-rose-100/80">
            {GIFT_CONFIG.tagline}
          </p>
          <div className="mt-12 text-[10px] uppercase tracking-[0.3em] text-white/45 animate-bounce">
            Scroll Down ↓
          </div>
        </section>

        {/* 2. PARCHMENT LETTER (Stationery Sheet with Double Hairline Border) */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-7">
            <p className="text-[11px] uppercase tracking-[0.28em] text-rose-200/75">
              My Heart to Yours
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-1">
              Personal Letter
            </h2>
          </div>

          <div className="relative rounded-sm bg-[#1a0b15]/95 p-3 sm:p-4 shadow-[0_25px_70px_rgba(0,0,0,0.75)]">
            <div className="border border-amber-200/25 p-6 sm:p-10">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-amber-200/65 mb-6">
                <span>Dear {GIFT_CONFIG.recipientName}</span>
                <span>
                  Page {letterPage + 1} / {GIFT_CONFIG.letterPages.length}
                </span>
              </div>

              <div className="min-h-[150px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={letterPage}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="font-serif text-xl sm:text-2xl leading-relaxed text-rose-50/90"
                  >
                    {GIFT_CONFIG.letterPages[letterPage]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="mt-8 pt-4 border-t border-amber-200/15 flex items-center justify-between">
                <button
                  onClick={() => setLetterPage((p) => Math.max(0, p - 1))}
                  disabled={letterPage === 0}
                  className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-rose-200/75 hover:text-white disabled:opacity-25 transition"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
                <button
                  onClick={() =>
                    setLetterPage((p) =>
                      Math.min(GIFT_CONFIG.letterPages.length - 1, p + 1)
                    )
                  }
                  disabled={letterPage === GIFT_CONFIG.letterPages.length - 1}
                  className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-amber-200 hover:text-white disabled:opacity-25 transition"
                >
                  Turn Page
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.section>

        {/* 3. STACKED REASONS DECK (Tap to cycle cards) */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md mx-auto"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-rose-200/75">
            Why You&apos;re Amazing
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-1 mb-8">
            Tap the Card to Read Next
          </h2>

          <div
            onClick={() => {
              setReasonIdx((i) => (i + 1) % GIFT_CONFIG.reasons.length);
              soundEngine.playChime("pop");
            }}
            className="relative h-64 cursor-pointer select-none"
          >
            {/* Back stacked cards */}
            <div className="absolute inset-0 rounded-xl bg-[#240d1b] border border-rose-200/15 rotate-3 translate-x-2 translate-y-1 shadow-xl" />
            <div className="absolute inset-0 rounded-xl bg-[#1f0a17] border border-rose-200/20 -rotate-2 -translate-x-1 shadow-xl" />

            {/* Front active card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={reasonIdx}
                initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, x: 40, rotate: 6 }}
                transition={{ duration: 0.3 }}
                className="relative h-full rounded-xl bg-[#2b1020] border border-amber-200/30 p-7 flex flex-col justify-between shadow-2xl"
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-amber-200/70">
                  <span>admit one</span>
                  <span>
                    0{reasonIdx + 1} / 0{GIFT_CONFIG.reasons.length}
                  </span>
                </div>
                <p className="font-serif italic text-xl sm:text-2xl text-rose-50 leading-snug">
                  “{GIFT_CONFIG.reasons[reasonIdx]}”
                </p>
                <span className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                  Tap for next reason →
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.section>

        {/* 4. REAL MATTE POLAROID MEMORIES */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-10">
            <p className="text-[11px] uppercase tracking-[0.28em] text-rose-200/75">
              Memories We Cherish
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-1">
              Tap Any Polaroid to Flip It
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
            {GIFT_CONFIG.memories.map((mem, idx) => {
              const isFlipped = !!flippedMem[mem.id];
              return (
                <motion.button
                  key={mem.id}
                  whileHover={{ y: -6, rotate: 0, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setFlippedMem((prev) => ({
                      ...prev,
                      [mem.id]: !prev[mem.id],
                    }));
                    soundEngine.playChime("pop");
                  }}
                  className={`text-left bg-[#faf5f0] text-slate-900 p-3 pb-5 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-transform ${
                    polaroidTilts[idx % polaroidTilts.length]
                  }`}
                >
                  <div className="relative aspect-[4/4] w-full overflow-hidden bg-slate-200">
                    {!isFlipped ? (
                      mem.imageUrl ? (
                        <img
                          src={mem.imageUrl}
                          alt={mem.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div
                          className={`w-full h-full bg-gradient-to-br ${mem.gradient} flex items-center justify-center text-4xl`}
                        >
                          {mem.emoji}
                        </div>
                      )
                    ) : (
                      <div className="w-full h-full bg-[#f4ece4] p-5 flex flex-col justify-center text-center">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-rose-700/70 mb-2">
                          {mem.date}
                        </span>
                        <p className="font-serif italic text-base sm:text-lg text-slate-800 leading-relaxed">
                          “{mem.hiddenNote}”
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="mt-3 px-1">
                    <p className="font-serif italic text-base text-slate-800">
                      {mem.caption}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.section>

        {/* 4B. MUSICAL GIFT BOXES (No title/song name — just Gift Box & Tap) */}
        <section className="space-y-10">
          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-rose-200/75">
              Tap Any Gift Box
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-1">
              Little Surprises Inside
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {UNIVERSE_GIFT_BOXES.map((box) => {
              const isOpen = !!openedBoxes[box.id];
              return (
                <motion.button
                  key={box.id}
                  whileHover={{ y: -8, scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => handleOpenGiftBox(box)}
                  className="group relative aspect-square rounded-2xl bg-[#1a0a14]/75 border border-amber-200/20 hover:border-amber-200/55 flex flex-col items-center justify-center gap-3 shadow-2xl cursor-pointer transition"
                >
                  <span className="text-5xl sm:text-6xl group-hover:scale-110 transition-transform">
                    {isOpen ? "🎊" : "🎁"}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.24em] text-amber-200/85">
                    Tap
                  </span>
                </motion.button>
              );
            })}
          </div>
        </section>

        <GiftBoxSlideshowModal box={activeBox} onClose={handleCloseGiftBox} />

        {/* 4C. CURATED MEMORY VAULT (10 BEST PHOTOS & 4 VIDEOS) */}
        {(vaultPhotos.length > 0 || PRANAVI_VIDEOS.length > 0) && (
          <section className="space-y-8">
            <div className="text-center">
              <p className="text-[11px] uppercase tracking-[0.28em] text-rose-200/75">
                {vaultPhotos.length} Selected Moments &middot; {PRANAVI_VIDEOS.length} Videos
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-1">
                {GIFT_CONFIG.recipientName}&apos;s Memory Vault
              </h2>
            </div>

            {PRANAVI_VIDEOS.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PRANAVI_VIDEOS.map((vid, idx) => (
                  <div
                    key={vid}
                    className="rounded-xl overflow-hidden bg-black/60 border border-white/10 shadow-xl"
                  >
                    <video
                      src={vid}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full max-h-72 object-contain bg-black"
                    />
                    <div className="px-3 py-2 text-[11px] font-serif italic text-white/65">
                      Moment Clip #{idx + 1}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {vaultPhotos.map((src, idx) => (
                <button
                  key={src}
                  onClick={() => setLightboxIdx(idx)}
                  className="aspect-[4/5] rounded-lg overflow-hidden border border-white/15 hover:scale-[1.03] transition shadow-xl"
                >
                  <img
                    src={src}
                    alt={`Memory ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Lightbox */}
        {lightboxIdx !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightboxIdx(null)}
          >
            <div
              className="relative max-w-3xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={vaultPhotos[lightboxIdx]}
                alt={`Memory ${lightboxIdx + 1}`}
                className="max-h-[78dvh] w-auto rounded-lg object-contain shadow-2xl"
              />
              <div className="mt-4 flex items-center gap-4">
                <button
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + vaultPhotos.length) %
                        vaultPhotos.length
                    )
                  }
                  className="rounded-full bg-white/15 hover:bg-white/25 px-4 py-2 text-xs text-white"
                >
                  ← Prev
                </button>
                <span className="text-xs text-white/75">
                  {lightboxIdx + 1} / {vaultPhotos.length}
                </span>
                <button
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % vaultPhotos.length)
                  }
                  className="rounded-full bg-white/15 hover:bg-white/25 px-4 py-2 text-xs text-white"
                >
                  Next →
                </button>
                <button
                  onClick={() => setLightboxIdx(null)}
                  className="rounded-full bg-rose-500/80 hover:bg-rose-500 px-4 py-2 text-xs text-white font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 5. MINI-GAMES */}
        <section>
          <MiniGames theme={theme} />
        </section>

        {/* 6. REAL SPINNING VINYL RECORD (No Card Box) */}
        <section className="text-center max-w-xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.28em] text-rose-200/75">
            {GIFT_CONFIG.senderName}&apos;s Voice Note
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-1 mb-8">
            Press Play to Listen
          </h2>

          <div className="flex flex-col items-center">
            <button
              onClick={toggleVoiceNote}
              className="group relative w-48 h-48 sm:w-56 sm:h-56 rounded-full shadow-[0_25px_60px_rgba(0,0,0,0.8)] flex items-center justify-center cursor-pointer"
              style={{
                background:
                  "repeating-radial-gradient(#0c0c0e 0, #0c0c0e 3px, #19191d 4px, #0c0c0e 6px)",
              }}
              aria-label="Play or pause voice note"
            >
              {/* Center Album Art */}
              <div
                className={`w-20 h-20 rounded-full overflow-hidden border-2 border-amber-200/60 flex items-center justify-center ${
                  voicePlaying ? "animate-spin" : ""
                }`}
                style={{ animationDuration: "5s" }}
              >
                {GIFT_CONFIG.storyCovers.story2 ? (
                  <img
                    src={GIFT_CONFIG.storyCovers.story2}
                    alt="Album art"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-rose-900" />
                )}
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-black/70 backdrop-blur-sm flex items-center justify-center text-white group-hover:scale-110 transition">
                  {voicePlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" />
                  )}
                </div>
              </div>
            </button>

            <p className="mt-6 font-serif italic text-base sm:text-lg text-rose-100/85 leading-relaxed">
              “{GIFT_CONFIG.audio.voiceNoteTranscript}”
            </p>
          </div>
        </section>

        {/* 7. REAL SEALED ENVELOPES (Open When) */}
        <section>
          <div className="text-center mb-10">
            <p className="text-[11px] uppercase tracking-[0.28em] text-rose-200/75">
              Letters for You
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-1">
              Open When You Need These Words
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GIFT_CONFIG.openWhenCards.map((card) => (
              <motion.button
                key={card.id}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setActiveCard(card);
                  soundEngine.playChime("unlock");
                }}
                className="relative h-36 rounded-lg bg-[#1d0c17] border border-amber-200/25 overflow-hidden text-left p-5 flex flex-col justify-end shadow-xl cursor-pointer group"
              >
                {/* Envelope V-Flap */}
                <div
                  className="absolute top-0 left-0 right-0 h-16 bg-[#2a1122] border-b border-amber-200/20"
                  style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
                />
                {/* Gold Wax Seal */}
                <div className="absolute top-11 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-rose-500 to-rose-800 border border-amber-200/40 shadow-md group-hover:scale-110 transition" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="font-serif text-base text-rose-50">
                    {card.label}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-amber-200/80">
                    Unseal →
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          {activeCard && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 max-w-xl mx-auto rounded-sm bg-[#1a0b15] border border-amber-200/30 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-serif text-2xl text-white">
                  {activeCard.title}
                </h4>
                <button
                  onClick={() => setActiveCard(null)}
                  className="text-xs text-white/55 hover:text-white"
                >
                  Close ✕
                </button>
              </div>
              <p className="font-serif italic text-lg text-rose-100/85 leading-relaxed">
                {activeCard.message}
              </p>
            </motion.div>
          )}
        </section>

        {/* 8. BIRTHDAY CAKE */}
        <section className="text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-rose-200/75">
            Make a Wish
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-1">
            {candlesLit ? "Blow Out the Candles" : "Wish Made ✨"}
          </h2>

          <div className="my-9 flex flex-col items-center">
            <div className="flex gap-5 mb-1">
              {[0, 1, 2].map((c) => (
                <div key={c} className="flex flex-col items-center">
                  <div
                    className={`w-3.5 h-5 rounded-full transition-all duration-500 ${
                      candlesLit
                        ? "bg-gradient-to-t from-orange-500 via-amber-300 to-yellow-100 animate-pulse shadow-[0_0_20px_rgba(251,191,36,0.95)]"
                        : "opacity-0 scale-0"
                    }`}
                  />
                  <div className="w-2.5 h-9 rounded-t-sm bg-gradient-to-b from-rose-300 to-rose-500" />
                </div>
              ))}
            </div>
            <div className="w-40 h-9 rounded-t-2xl bg-gradient-to-r from-rose-300 via-pink-200 to-rose-300 border-b-4 border-rose-400 shadow-lg" />
            <div className="w-52 h-12 rounded-b-2xl rounded-t-lg bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800 shadow-2xl" />
          </div>

          {candlesLit ? (
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={startMicBlow}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition ${theme.buttonBg} ${theme.buttonText}`}
              >
                <Mic className="w-3.5 h-3.5" />
                {micListening ? "Listening... Blow!" : "Blow Into Mic"}
              </button>
              <button
                onClick={blowCandles}
                className="rounded-full border border-white/25 px-6 py-3 text-xs uppercase tracking-[0.16em] text-white/85 hover:bg-white/10 transition"
              >
                Tap to Blow
              </button>
            </div>
          ) : (
            <button
              onClick={() => setCandlesLit(true)}
              className="text-xs uppercase tracking-[0.18em] text-white/60 hover:text-white underline"
            >
              Relight Candles
            </button>
          )}
        </section>

        {/* 9. FUTURE LETTER & FOOTER */}
        <section className="text-center max-w-xl mx-auto pt-6 border-t border-white/10">
          <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-white/55 mb-2">
            {futureUnlocked || sneakPeek ? (
              <Unlock className="w-3.5 h-3.5 text-emerald-300" />
            ) : (
              <Lock className="w-3.5 h-3.5 text-amber-300" />
            )}
            <span>{GIFT_CONFIG.futureLetter.title}</span>
          </div>

          {futureUnlocked || sneakPeek ? (
            <p className="mt-2 font-serif italic text-lg text-rose-100/85 leading-relaxed">
              {GIFT_CONFIG.futureLetter.message}
            </p>
          ) : (
            <div className="mt-2 space-y-3">
              <p className="text-xs text-white/55">
                Unlocks on{" "}
                {new Date(GIFT_CONFIG.futureLetter.unlockDateIso).toLocaleDateString()}
              </p>
              <button
                onClick={() => setSneakPeek(true)}
                className="text-xs uppercase tracking-[0.18em] text-amber-200/80 hover:text-amber-100 underline"
              >
                Sneak Peek Anyway
              </button>
            </div>
          )}

          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onPrevWorld}
              className="rounded-full border border-white/20 px-5 py-3 text-xs uppercase tracking-[0.16em] text-white/80 hover:bg-white/10"
            >
              ← Back to Story 1
            </button>
            <button
              onClick={onBackToHub}
              className="rounded-full border border-white/15 px-5 py-3 text-xs uppercase tracking-[0.16em] text-white/65 hover:bg-white/10"
            >
              Road Map
            </button>
            <button
              onClick={onNextWorld}
              className={`rounded-full px-7 py-3 text-xs uppercase tracking-[0.18em] font-semibold ${theme.buttonBg} ${theme.buttonText}`}
            >
              Enter 3D Island Game →
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
