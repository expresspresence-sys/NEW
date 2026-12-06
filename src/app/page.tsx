"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GIFT_CONFIG } from "@/config/giftConfig";
import { MUSIC_TRACKS, MusicTrack } from "@/config/musicCatalog";
import { THEMES, ThemeId } from "@/config/themes";
import { ResponsiveBackground } from "@/components/ResponsiveBackground";
import { YouTubeMusicPlayer } from "@/components/YouTubeMusicPlayer";
import { EntranceScreen } from "@/components/EntranceScreen";
import { HubScreen, WorldId } from "@/components/HubScreen";
import { TopBar } from "@/components/TopBar";
import { StoryWorld } from "@/components/worlds/StoryWorld";
import { UniverseWorld } from "@/components/worlds/UniverseWorld";
import { IslandWorld } from "@/components/worlds/IslandWorld";
import { ReplyCapsule } from "@/components/ReplyCapsule";

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [activeWorld, setActiveWorld] = useState<WorldId>("hub");
  const [visitedWorlds, setVisitedWorlds] = useState<WorldId[]>([]);
  const [themeId, setThemeId] = useState<ThemeId>(GIFT_CONFIG.defaultTheme);
  const [soundOn, setSoundOn] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<MusicTrack>(
    MUSIC_TRACKS.entrance
  );
  const [fadeNonce, setFadeNonce] = useState(0);

  const theme = THEMES[themeId];

  const handleEnter = (withSound: boolean) => {
    setEntered(true);
    setSoundOn(withSound);
    setCurrentTrack(MUSIC_TRACKS.entrance);
  };

  const handleSelectWorld = (world: WorldId) => {
    setActiveWorld(world);
    if (world !== "hub" && !visitedWorlds.includes(world)) {
      setVisitedWorlds((prev) => [...prev, world]);
    }
    if (world === "hub") setCurrentTrack(MUSIC_TRACKS.entrance);
    if (world === "story") setCurrentTrack(MUSIC_TRACKS.story1);
    if (world === "universe") setCurrentTrack(MUSIC_TRACKS.story2);
    if (world === "island") setCurrentTrack(MUSIC_TRACKS.islandWalk);
    if (world === "reply") setCurrentTrack(MUSIC_TRACKS.replyCapsule);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePlayTrack = (track: MusicTrack, withFade = false) => {
    if (withFade) {
      setFadeNonce((n) => n + 1);
    }
    setCurrentTrack(track);
    setSoundOn(true);
  };

  const handleTrackEnded = () => {
    if (currentTrack.youtubeId === MUSIC_TRACKS.vinylVoice.youtubeId) {
      handlePlayTrack(MUSIC_TRACKS.story2, true);
    }
  };

  const bgImage = !entered
    ? GIFT_CONFIG.backgrounds.entranceImage
    : activeWorld === "story"
    ? GIFT_CONFIG.backgrounds.storyBg
    : activeWorld === "universe"
    ? GIFT_CONFIG.backgrounds.universeBg
    : activeWorld === "reply"
    ? GIFT_CONFIG.backgrounds.replyBg
    : GIFT_CONFIG.backgrounds.hubImage;

  const rotateBg = !entered || activeWorld === "hub";

  return (
    <main className="relative min-h-[100dvh] w-full overflow-x-hidden">
      <YouTubeMusicPlayer
        youtubeId={currentTrack.youtubeId}
        startSeconds={currentTrack.startSeconds}
        endSeconds={currentTrack.endSeconds}
        playing={soundOn}
        fadeNonce={fadeNonce}
        onTrackEnded={handleTrackEnded}
      />

      {activeWorld !== "island" && (
        <ResponsiveBackground
          imageUrl={bgImage}
          rotateOnDesktop={rotateBg}
          theme={theme}
        />
      )}

      {!entered ? (
        <EntranceScreen theme={theme} onEnter={handleEnter} />
      ) : (
        <>
          <TopBar
            theme={theme}
            onChangeTheme={setThemeId}
            soundOn={soundOn}
            onToggleSound={() => setSoundOn((s) => !s)}
            showBackToHub={activeWorld !== "hub"}
            onBackToHub={() => handleSelectWorld("hub")}
            nowPlayingTitle={currentTrack.title}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeWorld}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              {activeWorld === "hub" && (
                <HubScreen
                  theme={theme}
                  visitedWorlds={visitedWorlds}
                  onSelectWorld={handleSelectWorld}
                />
              )}

              {activeWorld === "story" && (
                <StoryWorld
                  theme={theme}
                  onBackToHub={() => handleSelectWorld("hub")}
                  onNextWorld={() => handleSelectWorld("universe")}
                />
              )}

              {activeWorld === "universe" && (
                <UniverseWorld
                  theme={theme}
                  onBackToHub={() => handleSelectWorld("hub")}
                  onPrevWorld={() => handleSelectWorld("story")}
                  onNextWorld={() => handleSelectWorld("island")}
                  onPlayTrack={handlePlayTrack}
                  isVinylTrackActive={
                    soundOn &&
                    currentTrack.youtubeId === MUSIC_TRACKS.vinylVoice.youtubeId
                  }
                />
              )}

              {activeWorld === "island" && (
                <IslandWorld
                  theme={theme}
                  onBackToHub={() => handleSelectWorld("hub")}
                  onPrevWorld={() => handleSelectWorld("universe")}
                  onNextWorld={() => handleSelectWorld("reply")}
                  onPlayTrack={handlePlayTrack}
                />
              )}

              {activeWorld === "reply" && (
                <ReplyCapsule
                  theme={theme}
                  onBackToHub={() => handleSelectWorld("hub")}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </main>
  );
}
