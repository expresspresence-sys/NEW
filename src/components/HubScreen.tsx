"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, MessageCircleHeart } from "lucide-react";
import { GIFT_CONFIG } from "@/config/giftConfig";
import { ThemeConfig } from "@/config/themes";
import { BlurText } from "./reactbits/BlurText";

export type WorldId = "hub" | "story" | "universe" | "island" | "reply";

interface HubScreenProps {
  theme: ThemeConfig;
  visitedWorlds: WorldId[];
  onSelectWorld: (world: WorldId) => void;
}

function useFriendshipTimer(sinceIso: string) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null) return "";

  const start = new Date(sinceIso).getTime();
  const diffSec = Math.max(0, Math.floor((now - start) / 1000));
  const totalDays = Math.floor(diffSec / 86400);
  const years = Math.floor(totalDays / 365);
  const remDays = totalDays % 365;
  const hrs = Math.floor((diffSec % 86400) / 3600)
    .toString()
    .padStart(2, "0");
  const mins = Math.floor((diffSec % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const secs = (diffSec % 60).toString().padStart(2, "0");

  return `Since Nov 2023 · ${years}y ${remDays}d · ${hrs}:${mins}:${secs}`;
}

export function HubScreen({
  theme,
  visitedWorlds,
  onSelectWorld,
}: HubScreenProps) {
  const friendshipTimer = useFriendshipTimer(GIFT_CONFIG.countdown.togetherSinceIso);

  const stops = [
    {
      id: "story" as WorldId,
      step: "Stop 01",
      title: "The Story Book",
      subtitle: "Poetic chapters & memories — leads straight into Stop 02",
      cover: GIFT_CONFIG.storyCovers.story1,
    },
    {
      id: "universe" as WorldId,
      step: "Stop 02",
      title: "Wishes, Musical Gift Boxes & Gallery",
      subtitle: "Letters, 3-photo musical gift boxes, Polaroids, mini-games & cake",
      cover: GIFT_CONFIG.storyCovers.story2,
    },
    {
      id: "island" as WorldId,
      step: "Stop 03",
      title: "3D Island Adventure Game",
      subtitle: "Walk freely with joystick, open 3D boxes, light & cut the cake, launch fireworks",
      cover: GIFT_CONFIG.storyCovers.story3,
    },
  ];

  return (
    <div className="relative min-h-[100dvh] w-full pt-24 pb-24 px-5 sm:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Editorial Masthead */}
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-rose-200/80 mb-3 tabular-nums">
            {friendshipTimer || "Since Nov 2023"}
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-white">
            <BlurText text={`The Journey for ${GIFT_CONFIG.recipientName}`} />
          </h1>

          <p className="mt-3 font-serif italic text-base sm:text-lg text-rose-100/80">
            Follow the road forward step by step — or step back anytime.
          </p>

          <button
            onClick={() => onSelectWorld("story")}
            className={`mt-7 inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold shadow-2xl transition hover:scale-[1.03] active:scale-95 ${theme.buttonBg} ${theme.buttonText}`}
          >
            <span>Begin at Stop 01</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Winding Journey Road */}
        <div className="relative mt-14 space-y-10">
          {/* Vertical Road Line */}
          <div className="absolute left-6 sm:left-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-rose-300/60 via-amber-200/40 to-rose-300/20 -translate-x-1/2 pointer-events-none" />

          {stops.map((stop, idx) => {
            const visited = visitedWorlds.includes(stop.id);
            const isRight = idx % 2 === 1;
            return (
              <motion.div
                key={stop.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`relative flex items-center gap-5 pl-14 sm:pl-0 ${
                  isRight ? "sm:flex-row-reverse" : "sm:flex-row"
                }`}
              >
                {/* Road Milestone Dot */}
                <div
                  className={`absolute left-6 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border flex items-center justify-center text-xs font-serif z-10 ${
                    visited
                      ? "bg-emerald-500/90 border-emerald-200 text-white"
                      : "bg-[#1b0a16] border-amber-200/60 text-amber-200"
                  }`}
                >
                  {visited ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                </div>

                {/* Milestone Photo Card */}
                <button
                  onClick={() => onSelectWorld(stop.id)}
                  className={`w-full sm:w-[44%] group text-left cursor-pointer ${
                    isRight ? "sm:mr-auto" : "sm:ml-auto"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                    <img
                      src={stop.cover}
                      alt={stop.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09040a] via-[#09040a]/40 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-amber-200/85">
                        {stop.step}
                      </span>
                      <div className="flex items-center justify-between gap-2 mt-0.5">
                        <h2 className="font-serif text-xl sm:text-2xl text-white">
                          {stop.title}
                        </h2>
                        <ArrowRight className="w-4 h-4 text-rose-200 group-hover:translate-x-1 transition shrink-0" />
                      </div>
                      <p className="text-[11px] text-white/75 mt-1 line-clamp-2">
                        {stop.subtitle}
                      </p>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Final Stop: Reply Capsule */}
        <div className="mt-14 text-center">
          <button
            onClick={() => onSelectWorld("reply")}
            className="inline-flex items-center gap-2 rounded-full border border-rose-200/25 bg-black/45 backdrop-blur-md px-6 py-3 text-xs uppercase tracking-[0.18em] text-rose-100 hover:bg-white/10 transition"
          >
            <MessageCircleHeart className={`w-4 h-4 ${theme.accentText}`} />
            <span>Stop 04 · Leave Your Reply in the Capsule</span>
          </button>
        </div>
      </div>
    </div>
  );
}
