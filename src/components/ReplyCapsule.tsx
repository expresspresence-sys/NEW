"use client";

import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { Mic, Send, Square, Trash2, Heart } from "lucide-react";
import { GIFT_CONFIG } from "@/config/giftConfig";
import { ThemeConfig } from "@/config/themes";
import { soundEngine } from "@/lib/soundEngine";

interface ReplyItem {
  id: string;
  emoji?: string;
  text?: string;
  audioDataUrl?: string;
  createdAt: string;
}

interface ReplyCapsuleProps {
  theme: ThemeConfig;
  onBackToHub: () => void;
}

const STORAGE_KEY = "wish_universe_replies_v1";

export function ReplyCapsule({ theme, onBackToHub }: ReplyCapsuleProps) {
  const [replies, setReplies] = useState<ReplyItem[]>([]);
  const [textInput, setTextInput] = useState("");
  const [recording, setRecording] = useState(false);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setReplies(JSON.parse(raw));
    } catch {
      // ignore storage errors
    }
  }, []);

  const saveReplies = (next: ReplyItem[]) => {
    setReplies(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
  };

  const handleEmojiBurst = (emoji: string) => {
    soundEngine.playChime("celebrate");
    confetti({ particleCount: 55, spread: 70, origin: { y: 0.6 } });
    const item: ReplyItem = {
      id: `${Date.now()}-${Math.random()}`,
      emoji,
      createdAt: new Date().toLocaleString(),
    };
    saveReplies([item, ...replies]);
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim()) return;
    soundEngine.playChime("unlock");
    const item: ReplyItem = {
      id: `${Date.now()}-${Math.random()}`,
      text: textInput.trim(),
      createdAt: new Date().toLocaleString(),
    };
    saveReplies([item, ...replies]);
    setTextInput("");
  };

  const toggleRecording = async () => {
    if (recording && recorderRef.current) {
      recorderRef.current.stop();
      setRecording(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const reader = new FileReader();
        reader.onloadend = () => {
          const dataUrl = reader.result as string;
          const item: ReplyItem = {
            id: `${Date.now()}-${Math.random()}`,
            audioDataUrl: dataUrl,
            createdAt: new Date().toLocaleString(),
          };
          saveReplies([item, ...replies]);
          soundEngine.playChime("celebrate");
        };
        reader.readAsDataURL(blob);
      };
      rec.start();
      recorderRef.current = rec;
      setRecording(true);
    } catch {
      alert("Microphone permission is needed to record a voice reply!");
    }
  };

  const quickReactions = [
    { emoji: "❤️", label: "Love it" },
    { emoji: "🥺", label: "Tears of joy" },
    { emoji: "🫂", label: "Big hug" },
    { emoji: "🎉", label: "Celebrating" },
    { emoji: "🤝", label: "We're good" },
  ];

  return (
    <div
      className="min-h-[100dvh] w-full pt-20 pb-14 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-2xl space-y-6">
        <div
          className={`rounded-3xl border p-6 sm:p-8 shadow-2xl ${theme.cardBg} ${theme.cardBorder}`}
        >
          <div className="text-center">
            <Heart className={`w-8 h-8 mx-auto mb-2 ${theme.accentText}`} />
            <h1 className={`text-2xl sm:text-3xl font-bold ${theme.textPrimary}`}>
              Leave a Reply in the Capsule
            </h1>
            <p className={`mt-2 text-xs sm:text-sm ${theme.textMuted}`}>
              Send an instant reaction, text note, or voice memo back to{" "}
              <span className="font-semibold text-white">
                {GIFT_CONFIG.senderName}
              </span>
              . Everything here stays saved inside this memory.
            </p>
          </div>

          {/* Quick Emoji Reactions */}
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            {quickReactions.map((r) => (
              <button
                key={r.emoji}
                onClick={() => handleEmojiBurst(r.emoji)}
                className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-3.5 py-2 text-xs sm:text-sm text-white transition active:scale-95"
              >
                <span className="text-lg">{r.emoji}</span>
                <span>{r.label}</span>
              </button>
            ))}
          </div>

          {/* Text Reply Form */}
          <form onSubmit={handleSendText} className="mt-6 space-y-3">
            <textarea
              rows={3}
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder={`Write something back to ${GIFT_CONFIG.senderName}...`}
              className="w-full rounded-2xl bg-black/35 border border-white/15 p-4 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white/40"
            />
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className={`flex-1 flex items-center justify-center gap-2 rounded-2xl py-3 px-4 text-sm font-semibold transition ${theme.buttonBg} ${theme.buttonText}`}
              >
                <Send className="w-4 h-4" />
                Stamp Note Into Capsule
              </button>

              <button
                type="button"
                onClick={toggleRecording}
                className={`flex items-center justify-center gap-2 rounded-2xl py-3 px-4 text-sm font-semibold border transition ${
                  recording
                    ? "bg-rose-500 text-white border-rose-300 animate-pulse"
                    : "bg-white/10 hover:bg-white/20 text-white border-white/20"
                }`}
              >
                {recording ? (
                  <>
                    <Square className="w-4 h-4" />
                    Stop Recording
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" />
                    Record Voice Reply
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Saved Memory Wall */}
        <div
          className={`rounded-3xl border p-6 shadow-2xl ${theme.cardBg} ${theme.cardBorder}`}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className={`text-lg font-bold ${theme.textPrimary}`}>
              Memory Stamps ({replies.length})
            </h2>
            <button
              onClick={onBackToHub}
              className="text-xs text-white/65 hover:text-white underline"
            >
              ← Back to Hub
            </button>
          </div>

          {replies.length === 0 ? (
            <p className="text-xs sm:text-sm text-white/55 text-center py-6">
              No replies stamped yet — tap a reaction or leave the first note
              above!
            </p>
          ) : (
            <div className="space-y-3">
              {replies.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-black/30 border border-white/10 p-4 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    {item.emoji && (
                      <div className="text-2xl">Sent reaction {item.emoji}</div>
                    )}
                    {item.text && (
                      <p className="text-sm text-white/90 leading-relaxed">
                        “{item.text}”
                      </p>
                    )}
                    {item.audioDataUrl && (
                      <audio
                        controls
                        src={item.audioDataUrl}
                        className="w-full max-w-xs mt-1"
                      />
                    )}
                    <div className="text-[10px] text-white/45 mt-1.5">
                      {item.createdAt}
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      saveReplies(replies.filter((r) => r.id !== item.id))
                    }
                    className="text-white/35 hover:text-rose-300 p-1"
                    aria-label="Delete reply"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
