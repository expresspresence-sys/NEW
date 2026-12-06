"use client";

import React from "react";

export function ShinyText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-block bg-gradient-to-r from-rose-200 via-amber-100 to-rose-300 bg-[length:200%_auto] bg-clip-text text-transparent animate-[shine_5s_linear_infinite] ${className}`}
    >
      {text}
    </span>
  );
}
