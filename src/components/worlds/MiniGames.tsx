"use client";

import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { RotateCcw, Sparkles } from "lucide-react";
import { GIFT_CONFIG } from "@/config/giftConfig";
import { ThemeConfig } from "@/config/themes";
import { soundEngine } from "@/lib/soundEngine";

type GameTab = "pop" | "catch" | "match" | "spin" | "scratch";

export function MiniGames({ theme }: { theme: ThemeConfig }) {
  const [tab, setTab] = useState<GameTab>("pop");

  const tabs: { id: GameTab; label: string; emoji: string }[] = [
    { id: "pop", label: "Pop", emoji: "🎈" },
    { id: "catch", label: "Catch", emoji: "🧺" },
    { id: "match", label: "Match", emoji: "🃏" },
    { id: "spin", label: "Spin", emoji: "🎡" },
    { id: "scratch", label: "Scratch", emoji: "🪙" },
  ];

  return (
    <div
      className={`rounded-3xl border p-5 sm:p-8 shadow-2xl ${theme.cardBg} ${theme.cardBorder}`}
    >
      <div className="text-center mb-6">
        <span className={`text-xs uppercase tracking-widest font-semibold ${theme.accentText}`}>
          Our Little Play Zone
        </span>
        <h3 className={`mt-1 text-2xl sm:text-3xl font-bold ${theme.textPrimary}`}>
          Little Games Made Just for {GIFT_CONFIG.recipientName}
        </h3>
      </div>

      {/* Tab Bar */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition ${
              tab === t.id
                ? `${theme.buttonBg} ${theme.buttonText} shadow-lg`
                : "bg-white/10 text-white/80 hover:bg-white/15"
            }`}
          >
            <span>{t.emoji}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {tab === "pop" && <PopGame theme={theme} />}
      {tab === "catch" && <CatchGame theme={theme} />}
      {tab === "match" && <MatchGame theme={theme} />}
      {tab === "spin" && <SpinGame theme={theme} />}
      {tab === "scratch" && <ScratchGame theme={theme} />}
    </div>
  );
}

/* 1. POP THE BALLOONS */
function PopGame({ theme }: { theme: ThemeConfig }) {
  const [popped, setPopped] = useState<number[]>([]);
  const [lastMsg, setLastMsg] = useState<string>("");

  const colors = [
    "from-rose-400 to-rose-600",
    "from-amber-300 to-orange-500",
    "from-cyan-300 to-teal-500",
    "from-violet-400 to-purple-600",
    "from-pink-400 to-fuchsia-600",
    "from-emerald-300 to-teal-600",
    "from-yellow-300 to-amber-500",
    "from-indigo-400 to-blue-600",
  ];

  const handlePop = (idx: number) => {
    if (popped.includes(idx)) return;
    const next = [...popped, idx];
    setPopped(next);
    setLastMsg(GIFT_CONFIG.balloonMessages[idx]);
    soundEngine.playChime("pop");
    if (next.length === GIFT_CONFIG.balloonMessages.length) {
      soundEngine.playChime("celebrate");
      confetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } });
    }
  };

  return (
    <div className="text-center">
      <p className="text-xs sm:text-sm text-white/75 mb-4">
        Every balloon hides something I wanted you to know ({popped.length} /{" "}
        {GIFT_CONFIG.balloonMessages.length} popped)
      </p>

      <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-md mx-auto">
        {GIFT_CONFIG.balloonMessages.map((_, idx) => {
          const isPopped = popped.includes(idx);
          return (
            <button
              key={idx}
              onClick={() => handlePop(idx)}
              disabled={isPopped}
              className={`aspect-square rounded-full flex items-center justify-center text-2xl sm:text-3xl transition-all duration-300 ${
                isPopped
                  ? "bg-white/5 border border-white/10 scale-90 opacity-40"
                  : `bg-gradient-to-br ${colors[idx % colors.length]} shadow-lg hover:scale-110 active:scale-90`
              }`}
              aria-label={`Balloon ${idx + 1}`}
            >
              {isPopped ? "✨" : "🎈"}
            </button>
          );
        })}
      </div>

      {lastMsg && (
        <div className="mt-5 rounded-2xl bg-white/10 border border-white/15 p-4 max-w-md mx-auto text-sm sm:text-base font-medium text-white">
          “{lastMsg}”
        </div>
      )}

      {popped.length > 0 && (
        <button
          onClick={() => {
            setPopped([]);
            setLastMsg("");
          }}
          className="mt-4 inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Balloons
        </button>
      )}
    </div>
  );
}

/* 2. CATCH HEARTS & STARS */
function CatchGame({ theme }: { theme: ThemeConfig }) {
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [basketX, setBasketX] = useState(50);
  const [items, setItems] = useState<
    { id: number; x: number; y: number; emoji: string }[]
  >([]);
  const areaRef = useRef<HTMLDivElement>(null);
  const basketRef = useRef(50);
  basketRef.current = basketX;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setRunning(false);
          soundEngine.playChime("celebrate");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (!running) return;
    const emojis = ["💖", "⭐", "🎂", "🌹"];
    let nextId = 1;
    const spawner = setInterval(() => {
      setItems((prev) => [
        ...prev,
        {
          id: nextId++,
          x: 10 + Math.random() * 80,
          y: 0,
          emoji: emojis[Math.floor(Math.random() * emojis.length)],
        },
      ]);
    }, 650);

    const ticker = setInterval(() => {
      setItems((prev) => {
        const kept: typeof prev = [];
        for (const item of prev) {
          const ny = item.y + 5.5;
          if (ny >= 80 && ny <= 94 && Math.abs(item.x - basketRef.current) < 13) {
            setScore((s) => s + 1);
            soundEngine.playChime("pop");
          } else if (ny < 98) {
            kept.push({ ...item, y: ny });
          }
        }
        return kept;
      });
    }, 60);

    return () => {
      clearInterval(spawner);
      clearInterval(ticker);
    };
  }, [running]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!running || !areaRef.current) return;
    const rect = areaRef.current.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setBasketX(Math.max(10, Math.min(90, pct)));
  };

  return (
    <div className="max-w-md mx-auto text-center">
      <div className="flex items-center justify-between text-xs sm:text-sm text-white/80 mb-3 px-1">
        <span>Score: {score}</span>
        <span>Time: {timeLeft}s</span>
      </div>

      <div
        ref={areaRef}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerMove}
        style={{ touchAction: "none" }}
        className="relative h-64 rounded-2xl bg-black/35 border border-white/15 overflow-hidden select-none cursor-ew-resize"
      >
        {!running && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/55 backdrop-blur-sm p-4">
            <p className="text-sm text-white/85 mb-3">
              {timeLeft === 0
                ? `Awesome! You caught ${score} wishes! 🎉`
                : "Slide your finger or mouse to catch falling wishes!"}
            </p>
            <button
              onClick={() => {
                setScore(0);
                setTimeLeft(20);
                setItems([]);
                setRunning(true);
              }}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold ${theme.buttonBg} ${theme.buttonText}`}
            >
              {timeLeft === 0 ? "Play Again" : "Start Catching"}
            </button>
          </div>
        )}

        {items.map((it) => (
          <div
            key={it.id}
            className="absolute text-2xl -translate-x-1/2 pointer-events-none"
            style={{ left: `${it.x}%`, top: `${it.y}%` }}
          >
            {it.emoji}
          </div>
        ))}

        <div
          className="absolute bottom-3 -translate-x-1/2 text-3xl pointer-events-none transition-[left] duration-75"
          style={{ left: `${basketX}%` }}
        >
          🧺
        </div>
      </div>
    </div>
  );
}

/* 3. MEMORY MATCH */
function MatchGame({ theme }: { theme: ThemeConfig }) {
  const baseEmojis = ["🌹", "🎂", "✨", "💌", "🎵", "🦋"];
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);

  const initGame = () => {
    const deck = [...baseEmojis, ...baseEmojis].sort(() => Math.random() - 0.5);
    setCards(deck);
    setFlipped([]);
    setMatched([]);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleFlip = (idx: number) => {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(idx))
      return;
    const next = [...flipped, idx];
    setFlipped(next);
    if (next.length === 2) {
      const [a, b] = next;
      if (cards[a] === cards[b]) {
        const nextMatched = [...matched, a, b];
        setMatched(nextMatched);
        setFlipped([]);
        soundEngine.playChime("pop");
        if (nextMatched.length === cards.length) {
          soundEngine.playChime("celebrate");
          confetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } });
        }
      } else {
        setTimeout(() => setFlipped([]), 650);
      }
    }
  };

  return (
    <div className="max-w-sm mx-auto text-center">
      <p className="text-xs sm:text-sm text-white/75 mb-4">
        Match all {baseEmojis.length} pairs ({matched.length / 2} /{" "}
        {baseEmojis.length})
      </p>
      <div className="grid grid-cols-4 gap-2.5">
        {cards.map((emoji, idx) => {
          const open = flipped.includes(idx) || matched.includes(idx);
          return (
            <button
              key={idx}
              onClick={() => handleFlip(idx)}
              className={`aspect-square rounded-2xl border text-2xl flex items-center justify-center transition-all duration-300 ${
                open
                  ? "bg-white/20 border-white/40 scale-100"
                  : "bg-white/5 border-white/15 hover:bg-white/10 active:scale-95"
              }`}
            >
              {open ? emoji : "❔"}
            </button>
          );
        })}
      </div>
      {matched.length === cards.length && cards.length > 0 && (
        <div className="mt-4">
          <p className={`text-sm font-semibold ${theme.accentText} mb-2`}>
            All matched! You know us so well ✨
          </p>
          <button
            onClick={initGame}
            className="text-xs text-white/70 hover:text-white underline"
          >
            Shuffle & Play Again
          </button>
        </div>
      )}
    </div>
  );
}

/* 4. SPIN THE WHEEL */
function SpinGame({ theme }: { theme: ThemeConfig }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [prize, setPrize] = useState<string | null>(null);
  const prizes = GIFT_CONFIG.spinPrizes;

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setPrize(null);
    const chosenIdx = Math.floor(Math.random() * prizes.length);
    const sliceDeg = 360 / prizes.length;
    const extraSpins = 360 * 5;
    const targetDeg =
      rotation + extraSpins + (360 - (chosenIdx * sliceDeg + sliceDeg / 2));
    setRotation(targetDeg);

    setTimeout(() => {
      setSpinning(false);
      setPrize(prizes[chosenIdx]);
      soundEngine.playChime("celebrate");
      confetti({ particleCount: 70, spread: 65, origin: { y: 0.65 } });
    }, 3200);
  };

  return (
    <div className="max-w-md mx-auto text-center">
      <div className="relative w-56 h-56 sm:w-64 sm:h-64 mx-auto my-2">
        {/* Pointer */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 text-2xl">
          🔻
        </div>
        {/* Wheel */}
        <div
          className="w-full h-full rounded-full border-4 border-white/30 shadow-2xl transition-transform duration-[3200ms] ease-out relative overflow-hidden"
          style={{
            transform: `rotate(${rotation}deg)`,
            background:
              "conic-gradient(#fb7185 0deg 60deg, #fbbf24 60deg 120deg, #2dd4bf 120deg 180deg, #a78bfa 180deg 240deg, #f472b6 240deg 300deg, #60a5fa 300deg 360deg)",
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-slate-950 border-2 border-white/40 flex items-center justify-center text-lg">
              🎁
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={handleSpin}
        disabled={spinning}
        className={`mt-5 rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition hover:brightness-110 active:scale-95 disabled:opacity-60 ${theme.buttonBg} ${theme.buttonText}`}
      >
        {spinning ? "Spinning..." : "Spin for Your Gift!"}
      </button>

      {prize && (
        <div className="mt-4 rounded-2xl bg-white/10 border border-white/20 p-4">
          <div className="text-xs uppercase tracking-wider text-white/60">
            You Won
          </div>
          <div className="text-base sm:text-lg font-bold text-white mt-1">
            🎉 {prize}
          </div>
        </div>
      )}
    </div>
  );
}

/* 5. SCRATCH CARD */
function ScratchGame({ theme }: { theme: ThemeConfig }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scratched, setScratched] = useState(false);
  const drawingRef = useRef(false);

  const initCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    setScratched(false);
    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#fbbf24");
    grad.addColorStop(0.5, "#fde68a");
    grad.addColorStop(1, "#d97706");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#451a03";
    ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✨ Scratch Here With Finger/Mouse ✨", canvas.width / 2, canvas.height / 2 + 5);
  };

  useEffect(() => {
    initCanvas();
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    if (!scratched) {
      setScratched(true);
      soundEngine.playChime("unlock");
    }
  };

  return (
    <div className="max-w-sm mx-auto text-center">
      <div className="relative w-full h-44 rounded-2xl overflow-hidden border border-white/25 bg-gradient-to-br from-rose-950/90 to-slate-950 flex flex-col items-center justify-center p-5">
        <Sparkles className={`w-6 h-6 ${theme.accentText} mb-1.5`} />
        <h4 className="text-base sm:text-lg font-bold text-white">
          {GIFT_CONFIG.scratchReward.headline}
        </h4>
        <p className="text-xs sm:text-sm text-white/80 mt-1">
          {GIFT_CONFIG.scratchReward.detail}
        </p>

        <canvas
          ref={canvasRef}
          width={360}
          height={176}
          style={{ touchAction: "none" }}
          onPointerDown={(e) => {
            drawingRef.current = true;
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (drawingRef.current) scratchAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => (drawingRef.current = false)}
          onPointerLeave={() => (drawingRef.current = false)}
          className="absolute inset-0 w-full h-full cursor-pointer"
        />
      </div>
      <button
        onClick={initCanvas}
        className="mt-3 inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Reset Scratch Card
      </button>
    </div>
  );
}
