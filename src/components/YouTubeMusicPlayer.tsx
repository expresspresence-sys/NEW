"use client";

import React, { useEffect, useRef } from "react";

interface YTPlayer {
  loadVideoById: (
    opts:
      | string
      | { videoId: string; startSeconds?: number; endSeconds?: number }
  ) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (v: number) => void;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: {
          height: string;
          width: string;
          videoId: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (e: { target: YTPlayer }) => void;
            onStateChange?: (e: { data: number; target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YouTubeMusicPlayerProps {
  youtubeId: string;
  startSeconds?: number;
  endSeconds?: number;
  playing: boolean;
  fadeNonce?: number;
  onTrackEnded?: () => void;
}

export function YouTubeMusicPlayer({
  youtubeId,
  startSeconds,
  endSeconds,
  playing,
  fadeNonce = 0,
  onTrackEnded,
}: YouTubeMusicPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const latestRef = useRef({ youtubeId, startSeconds, endSeconds, playing, onTrackEnded });
  const fadeTimerRef = useRef<number | null>(null);

  latestRef.current = { youtubeId, startSeconds, endSeconds, playing, onTrackEnded };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const initPlayer = () => {
      if (!containerRef.current || playerRef.current || !window.YT?.Player) return;
      playerRef.current = new window.YT.Player(containerRef.current, {
        height: "1",
        width: "1",
        videoId: latestRef.current.youtubeId,
        playerVars: {
          autoplay: latestRef.current.playing ? 1 : 0,
          controls: 0,
          playsinline: 1,
        },
        events: {
          onReady: (e) => {
            readyRef.current = true;
            e.target.setVolume(70);
            if (latestRef.current.playing) {
              e.target.unMute();
              e.target.playVideo();
            } else {
              e.target.pauseVideo();
            }
          },
          onStateChange: (e) => {
            // 0 = YT.PlayerState.ENDED
            if (e.data === 0) {
              if (latestRef.current.endSeconds !== undefined) {
                latestRef.current.onTrackEnded?.();
              } else if (latestRef.current.playing) {
                // Loop normal background / box tracks seamlessly
                e.target.loadVideoById({
                  videoId: latestRef.current.youtubeId,
                  startSeconds: latestRef.current.startSeconds ?? 0,
                });
              }
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevCb = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCb?.();
        initPlayer();
      };
      if (!document.getElementById("yt-iframe-api")) {
        const tag = document.createElement("script");
        tag.id = "yt-iframe-api";
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }
    }

    return () => {
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
        readyRef.current = false;
      }
    };
  }, []);

  useEffect(() => {
    if (!readyRef.current || !playerRef.current || !youtubeId) return;
    if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);

    const p = playerRef.current;
    const loadPayload =
      startSeconds !== undefined || endSeconds !== undefined
        ? { videoId: youtubeId, startSeconds: startSeconds ?? 0, endSeconds }
        : { videoId: youtubeId, startSeconds: 0 };

    if (fadeNonce > 0) {
      let vol = 70;
      fadeTimerRef.current = window.setInterval(() => {
        vol -= 12;
        try {
          if (vol <= 5) {
            if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
            p.loadVideoById(loadPayload);
            p.setVolume(0);
            if (latestRef.current.playing) {
              p.unMute();
              p.playVideo();
              let up = 0;
              const upTimer = window.setInterval(() => {
                up += 12;
                try {
                  p.setVolume(Math.min(70, up));
                } catch {
                  // ignore
                }
                if (up >= 70) clearInterval(upTimer);
              }, 80);
            }
          } else {
            p.setVolume(vol);
          }
        } catch {
          if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
        }
      }, 90);
    } else {
      try {
        p.setVolume(70);
        p.loadVideoById(loadPayload);
        if (playing) {
          p.unMute();
          p.playVideo();
        } else {
          p.pauseVideo();
        }
      } catch {
        // ignore
      }
    }
  }, [youtubeId, startSeconds, endSeconds, fadeNonce, playing]);

  useEffect(() => {
    if (!readyRef.current || !playerRef.current) return;
    try {
      if (playing) {
        playerRef.current.unMute();
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    } catch {
      // ignore
    }
  }, [playing]);

  return (
    <div
      className="fixed -bottom-10 -left-10 w-1 h-1 opacity-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div ref={containerRef} />
    </div>
  );
}
