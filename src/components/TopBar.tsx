"use client";

import React, { useState } from "react";
import { ArrowLeft, Music, Palette, Volume2, VolumeX } from "lucide-react";
import { THEME_LIST, ThemeConfig, ThemeId } from "@/config/themes";

interface TopBarProps {
  theme: ThemeConfig;
  onChangeTheme: (id: ThemeId) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  showBackToHub: boolean;
  onBackToHub: () => void;
  nowPlayingTitle?: string;
}

export function TopBar({
  theme,
  onChangeTheme,
  soundOn,
  onToggleSound,
  showBackToHub,
  onBackToHub,
  nowPlayingTitle,
}: TopBarProps) {
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  return (
    <header className="no-print fixed top-0 left-0 right-0 z-50 px-3 py-2.5 sm:px-6 sm:py-3 pointer-events-none">
      <div className="mx-auto max-w-6xl flex items-center justify-between gap-2 pointer-events-auto">
        {/* Left: Back to Road or Now Playing */}
        <div className="flex items-center gap-2 min-w-0">
          {showBackToHub && (
            <button
              onClick={onBackToHub}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium border ${theme.cardBg} ${theme.cardBorder} ${theme.textPrimary} hover:scale-[1.02] active:scale-95 transition shadow-lg shrink-0`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Journey Road</span>
            </button>
          )}

          {nowPlayingTitle && (
            <div
              className={`hidden sm:flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] border ${theme.cardBg} ${theme.cardBorder} text-white/80 max-w-[240px]`}
            >
              <Music className={`w-3 h-3 shrink-0 ${soundOn ? theme.accentText + " animate-pulse" : "opacity-50"}`} />
              <span className="truncate">{nowPlayingTitle}</span>
            </div>
          )}
        </div>

        {/* Right: Theme Switcher + Audio Toggle */}
        <div className="flex items-center gap-2 relative shrink-0">
          <button
            onClick={() => setThemeMenuOpen((prev) => !prev)}
            className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium border ${theme.cardBg} ${theme.cardBorder} ${theme.textPrimary} hover:scale-[1.02] active:scale-95 transition shadow-lg`}
            aria-label="Switch Theme"
          >
            <Palette className={`w-3.5 h-3.5 ${theme.accentText}`} />
            <span className="hidden sm:inline">{theme.name}</span>
            <span>{theme.emoji}</span>
          </button>

          {themeMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setThemeMenuOpen(false)}
              />
              <div
                className={`absolute right-0 top-12 z-50 w-64 rounded-2xl border p-2 shadow-2xl bg-slate-950/95 backdrop-blur-2xl ${theme.cardBorder}`}
              >
                <div className="px-3 py-1.5 text-[11px] uppercase tracking-wider text-white/50 font-semibold">
                  Switch Mood & Theme
                </div>
                <div className="space-y-1 mt-1">
                  {THEME_LIST.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        onChangeTheme(t.id);
                        setThemeMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs transition ${
                        t.id === theme.id
                          ? "bg-white/15 text-white font-semibold"
                          : "text-white/75 hover:bg-white/10"
                      }`}
                    >
                      <span className="text-base">{t.emoji}</span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate">{t.name}</div>
                        <div className="text-[10px] text-white/50 truncate">
                          {t.tagline}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <button
            onClick={onToggleSound}
            className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium border ${theme.cardBg} ${theme.cardBorder} ${theme.textPrimary} hover:scale-[1.02] active:scale-95 transition shadow-lg`}
            aria-label={soundOn ? "Mute music" : "Play music"}
          >
            {soundOn ? (
              <Volume2 className={`w-3.5 h-3.5 ${theme.accentText}`} />
            ) : (
              <VolumeX className="w-3.5 h-3.5 opacity-60" />
            )}
            <span className="hidden sm:inline">{soundOn ? "Music On" : "Muted"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
