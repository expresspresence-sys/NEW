"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeConfig } from "@/config/themes";
import { StarfieldCanvas } from "./reactbits/StarfieldCanvas";

interface ResponsiveBackgroundProps {
  imageUrl?: string;
  rotateOnDesktop?: boolean;
  theme: ThemeConfig;
}

export function ResponsiveBackground({
  imageUrl = "/assets/backgrounds/pranavi-bg.jpg",
  rotateOnDesktop = true,
  theme,
}: ResponsiveBackgroundProps) {
  return (
    <>
      <div className="no-print fixed inset-0 z-0 overflow-hidden bg-[#09040a] pointer-events-none">
        <AnimatePresence mode="wait">
          {imageUrl && (
            <motion.div
              key={`${imageUrl}-${rotateOnDesktop}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <img
                src={imageUrl}
                alt=""
                aria-hidden="true"
                className={
                  rotateOnDesktop
                    ? "w-full h-full object-cover md:rotate-90 md:w-[100dvh] md:h-[100vw] md:max-w-none opacity-80"
                    : "w-full h-full object-cover opacity-75"
                }
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Light theme color wash so the photo clearly shines through */}
        <div
          className={`absolute inset-0 bg-gradient-to-b ${theme.bgGradient} opacity-35 mix-blend-multiply`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,3,10,0.18)_20%,rgba(8,3,10,0.62)_95%)]" />
      </div>

      <StarfieldCanvas color={theme.particleColor} />
    </>
  );
}
