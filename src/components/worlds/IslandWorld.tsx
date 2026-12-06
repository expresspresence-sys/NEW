"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import confetti from "canvas-confetti";
import {
  Flame,
  Gift,
  Mic,
  Moon,
  Sparkles,
  Sun,
  Utensils,
} from "lucide-react";
import {
  GiftBoxData,
  ISLAND_GIFT_BOXES,
  MUSIC_TRACKS,
  MusicTrack,
} from "@/config/musicCatalog";
import { PRANAVI_PHOTOS } from "@/config/pranaviMedia";
import { ThemeConfig } from "@/config/themes";
import { GiftBoxSlideshowModal } from "../GiftBoxSlideshowModal";

interface IslandWorldProps {
  theme: ThemeConfig;
  onBackToHub: () => void;
  onPrevWorld: () => void;
  onNextWorld: () => void;
  onPlayTrack: (track: MusicTrack, withFade?: boolean) => void;
}

type NearbyZone =
  | { kind: "box"; index: number }
  | { kind: "cake" }
  | { kind: "lantern" }
  | { kind: "balloon" }
  | null;

type CakeStage = "unlit" | "lit" | "blown" | "cut";

const BOX_POSITIONS: [number, number][] = [
  [-6.2, 4.2],
  [6.2, 4.5],
  [5.8, -4.2],
];
const CAKE_POS: [number, number] = [-5.5, -4.5];
const LANTERN_POS: [number, number] = [0, -7.8];
const BALLOON_POS: [number, number] = [0, 0];

export function IslandWorld({
  theme,
  onPrevWorld,
  onNextWorld,
  onPlayTrack,
}: IslandWorldProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [nightMode, setNightMode] = useState(true);
  const [nearby, setNearby] = useState<NearbyZone>(null);
  const [openedBoxes, setOpenedBoxes] = useState<Record<number, boolean>>({});
  const [activeBoxModal, setActiveBoxModal] = useState<GiftBoxData | null>(null);
  const [cakeStage, setCakeStage] = useState<CakeStage>("unlit");
  const [micListening, setMicListening] = useState(false);
  const [lanternOpen, setLanternOpen] = useState(false);
  const [balloonLaunched, setBalloonLaunched] = useState(false);

  // Refs synced with Three.js loop
  const joyVecRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const keysRef = useRef<Record<string, boolean>>({});
  const nightModeRef = useRef(nightMode);
  nightModeRef.current = nightMode;
  const cakeStageRef = useRef<CakeStage>(cakeStage);
  cakeStageRef.current = cakeStage;
  const openedBoxesRef = useRef<Record<number, boolean>>(openedBoxes);
  openedBoxesRef.current = openedBoxes;
  const balloonLaunchedRef = useRef(balloonLaunched);
  balloonLaunchedRef.current = balloonLaunched;

  // Callbacks stored in refs for Three.js raycast taps
  const openBoxRef = useRef<(idx: number) => void>(() => {});
  openBoxRef.current = (idx: number) => {
    const box = ISLAND_GIFT_BOXES[idx];
    if (!box) return;
    setOpenedBoxes((prev) => ({ ...prev, [idx]: true }));
    setActiveBoxModal(box);
    onPlayTrack(box.track, true);
    confetti({ particleCount: 70, spread: 75, origin: { y: 0.6 } });
  };

  const handleCloseBoxModal = () => {
    setActiveBoxModal(null);
    onPlayTrack(MUSIC_TRACKS.islandWalk, true);
  };

  const handleLightCandles = () => {
    setCakeStage("lit");
    onPlayTrack(MUSIC_TRACKS.cakeCelebration);
  };

  const handleBlowCandles = () => {
    setCakeStage("blown");
    setMicListening(false);
    onPlayTrack(MUSIC_TRACKS.cakeCelebration);
    confetti({ particleCount: 95, spread: 85, origin: { y: 0.6 } });
  };

  const handleCutCake = () => {
    setCakeStage("cut");
    confetti({ particleCount: 110, spread: 90, origin: { y: 0.55 } });
  };

  const startMicBlow = async () => {
    if (cakeStageRef.current !== "lit") return;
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
        if (cakeStageRef.current !== "lit") {
          stream.getTracks().forEach((t) => t.stop());
          ctx.close().catch(() => {});
          return;
        }
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        if (avg > 45) {
          stream.getTracks().forEach((t) => t.stop());
          ctx.close().catch(() => {});
          handleBlowCandles();
          return;
        }
        requestAnimationFrame(check);
      };
      check();
    } catch {
      handleBlowCandles();
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(
      nightModeRef.current ? theme.islandSkyNight : theme.islandSkyDay
    );
    scene.fog = new THREE.FogExp2(
      nightModeRef.current ? theme.islandSkyNight : theme.islandSkyDay,
      0.02
    );

    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.1,
      160
    );
    camera.position.set(0, 8, 17);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xffe9c7, 1.15);
    dirLight.position.set(12, 18, 10);
    scene.add(dirLight);

    // Ocean & Island
    const ocean = new THREE.Mesh(
      new THREE.CircleGeometry(70, 48),
      new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.3 })
    );
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -0.5;
    scene.add(ocean);

    const sand = new THREE.Mesh(
      new THREE.CylinderGeometry(13.5, 14.5, 0.9, 36),
      new THREE.MeshStandardMaterial({ color: 0xe7c68b, roughness: 0.9 })
    );
    sand.position.y = -0.35;
    scene.add(sand);

    const grass = new THREE.Mesh(
      new THREE.CylinderGeometry(11.5, 12.2, 0.6, 36),
      new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.85 })
    );
    grass.position.y = 0.05;
    scene.add(grass);

    // Trees
    const treePositions: [number, number][] = [
      [-9.5, 5],
      [-9, -6],
      [9, -5.5],
      [9.5, 5],
      [-3, -10],
      [4, -9.5],
      [-8.5, 0],
      [8.5, 0.5],
    ];
    treePositions.forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.28, 1.6, 8),
        new THREE.MeshStandardMaterial({ color: 0x6b4226 })
      );
      trunk.position.set(tx, 1.1, tz);
      const foliage = new THREE.Mesh(
        new THREE.ConeGeometry(1.15, 2.4, 8),
        new THREE.MeshStandardMaterial({ color: 0x1b4332 })
      );
      foliage.position.set(tx, 2.7, tz);
      scene.add(trunk, foliage);
    });

    // Floating 3D Photo Frames
    const texLoader = new THREE.TextureLoader();
    [-1.4, 0, 1.4].forEach((offset, idx) => {
      const url = PRANAVI_PHOTOS[idx];
      const mat = url
        ? new THREE.MeshBasicMaterial({ map: texLoader.load(url) })
        : new THREE.MeshStandardMaterial({ color: 0xfda4af });
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.3, 0.08), mat);
      frame.position.set(offset, 1.4, 7.5 - Math.abs(offset) * 0.25);
      frame.rotation.y = offset * -0.22;
      scene.add(frame);
    });

    // Fireflies
    const ffCount = 140;
    const ffGeo = new THREE.BufferGeometry();
    const ffPos = new Float32Array(ffCount * 3);
    for (let i = 0; i < ffCount; i++) {
      ffPos[i * 3] = (Math.random() - 0.5) * 24;
      ffPos[i * 3 + 1] = 0.8 + Math.random() * 8;
      ffPos[i * 3 + 2] = (Math.random() - 0.5) * 24;
    }
    ffGeo.setAttribute("position", new THREE.BufferAttribute(ffPos, 3));
    const ffMat = new THREE.PointsMaterial({
      color: 0xfde047,
      size: 0.22,
      transparent: true,
      opacity: 0.9,
    });
    const fireflies = new THREE.Points(ffGeo, ffMat);
    scene.add(fireflies);

    // 3 Interactive 3D Gift Boxes (clickable!)
    const clickableBoxes: THREE.Object3D[] = [];
    const boxLids: THREE.Mesh[] = [];
    BOX_POSITIONS.forEach(([bx, bz], idx) => {
      const group = new THREE.Group();
      group.userData = { boxIndex: idx };

      const base = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.85, 1.1),
        new THREE.MeshStandardMaterial({ color: idx === 1 ? 0xec4899 : 0xe11d48 })
      );
      base.position.y = 0.42;
      base.userData = { boxIndex: idx };

      const lid = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 0.22, 1.2),
        new THREE.MeshStandardMaterial({ color: 0xfbbf24 })
      );
      lid.position.y = 0.95;
      lid.userData = { boxIndex: idx };
      boxLids.push(lid);

      const pad = new THREE.Mesh(
        new THREE.RingGeometry(0.9, 1.15, 24),
        new THREE.MeshBasicMaterial({
          color: 0xfbbf24,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.6,
        })
      );
      pad.rotation.x = -Math.PI / 2;
      pad.position.y = 0.03;

      group.add(base, lid, pad);
      group.position.set(bx, 0.35, bz);
      scene.add(group);
      clickableBoxes.push(base, lid);
    });

    // 3D Cake + Candles + Knife + Slice
    const cakeGroup = new THREE.Group();
    const cakeTier1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 0.55, 20),
      new THREE.MeshStandardMaterial({ color: 0xfda4af })
    );
    cakeTier1.position.y = 0.28;
    const cakeTier2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 0.45, 20),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7 })
    );
    cakeTier2.position.y = 0.78;

    const cakeFlames: THREE.Mesh[] = [];
    [-0.22, 0, 0.22].forEach((cx) => {
      const stick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.35, 8),
        new THREE.MeshStandardMaterial({ color: 0xf43f5e })
      );
      stick.position.set(cx, 1.18, 0);
      const flame = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xfef08a })
      );
      flame.position.set(cx, 1.42, 0);
      cakeGroup.add(stick, flame);
      cakeFlames.push(flame);
    });

    // 3D Knife next to cake
    const knifeGroup = new THREE.Group();
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.7, 0.16),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8, roughness: 0.2 })
    );
    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.32, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x78350f })
    );
    handle.position.y = 0.48;
    knifeGroup.add(blade, handle);
    knifeGroup.position.set(1.2, 1.0, 0.3);
    knifeGroup.rotation.z = 0.35;

    // 3D Cut Slice
    const cakeSlice = new THREE.Mesh(
      new THREE.ConeGeometry(0.45, 0.55, 4),
      new THREE.MeshStandardMaterial({ color: 0xfda4af })
    );
    cakeSlice.position.set(1.15, 0.3, 0.9);
    cakeSlice.visible = false;

    cakeGroup.add(cakeTier1, cakeTier2, knifeGroup, cakeSlice);
    cakeGroup.position.set(CAKE_POS[0], 0.35, CAKE_POS[1]);
    scene.add(cakeGroup);

    // 3D Lantern
    const lantern = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.25, 0.85, 12),
      new THREE.MeshBasicMaterial({ color: 0xfb923c })
    );
    lantern.position.set(LANTERN_POS[0], 1.6, LANTERN_POS[1]);
    scene.add(lantern);

    // 3D Hot Air Balloon
    const balloonGroup = new THREE.Group();
    const env = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0xec4899 })
    );
    env.position.y = 2.6;
    const basket = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.5, 0.65),
      new THREE.MeshStandardMaterial({ color: 0x92400e })
    );
    basket.position.y = 0.8;
    balloonGroup.add(env, basket);
    balloonGroup.position.set(BALLOON_POS[0], 0.35, BALLOON_POS[1]);
    scene.add(balloonGroup);

    // Player Avatar with legs for walking animation
    const avatar = new THREE.Group();
    const torso = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.28, 0.4, 6, 12),
      new THREE.MeshStandardMaterial({ color: 0xf472b6 })
    );
    torso.position.y = 0.65;
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7 })
    );
    head.position.y = 1.2;
    avatar.add(torso, head);
    avatar.position.set(0, 0.35, 9.2);
    scene.add(avatar);

    // Raycaster for tapping 3D gift boxes directly on screen
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onCanvasClick = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableBoxes, false);
      if (hits.length > 0) {
        const boxIdx = hits[0].object.userData.boxIndex as number;
        const [bx, bz] = BOX_POSITIONS[boxIdx];
        const dist = Math.hypot(avatar.position.x - bx, avatar.position.z - bz);
        if (dist < 4.5) {
          openBoxRef.current(boxIdx);
        }
      }
    };
    renderer.domElement.addEventListener("pointerdown", onCanvasClick);

    const onKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    let animId = 0;
    const clock = new THREE.Clock();
    let lastZoneKey = "";

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const targetSky = nightModeRef.current
        ? theme.islandSkyNight
        : theme.islandSkyDay;
      scene.background = new THREE.Color(targetSky);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.setHex(targetSky);
      }
      ffMat.opacity = nightModeRef.current ? 0.9 : 0.25;
      ambient.intensity = nightModeRef.current ? 0.58 : 0.95;
      fireflies.rotation.y = elapsed * 0.05;

      // Animate opened 3D box lids
      boxLids.forEach((lid, idx) => {
        const isOpen = !!openedBoxesRef.current[idx];
        lid.position.y = THREE.MathUtils.lerp(lid.position.y, isOpen ? 1.65 : 0.95, 0.1);
        lid.rotation.x = THREE.MathUtils.lerp(lid.rotation.x, isOpen ? -0.8 : 0, 0.1);
      });

      // Cake state visuals
      const st = cakeStageRef.current;
      cakeFlames.forEach((f, idx) => {
        f.visible = st === "lit";
        f.scale.setScalar(0.9 + Math.sin(elapsed * 9 + idx) * 0.2);
      });
      knifeGroup.visible = st === "blown" || st === "cut";
      if (st === "cut") {
        knifeGroup.position.x = THREE.MathUtils.lerp(knifeGroup.position.x, 0.2, 0.08);
        knifeGroup.position.y = THREE.MathUtils.lerp(knifeGroup.position.y, 0.75, 0.08);
        cakeSlice.visible = true;
      }

      // Balloon ascent
      balloonGroup.position.y = balloonLaunchedRef.current
        ? Math.min(14, balloonGroup.position.y + dt * 2.4)
        : 0.35 + Math.sin(elapsed * 1.5) * 0.12;

      // Movement
      let vx = joyVecRef.current.x;
      let vz = joyVecRef.current.y;
      if (keysRef.current["w"] || keysRef.current["arrowup"]) vz -= 1;
      if (keysRef.current["s"] || keysRef.current["arrowdown"]) vz += 1;
      if (keysRef.current["a"] || keysRef.current["arrowleft"]) vx -= 1;
      if (keysRef.current["d"] || keysRef.current["arrowright"]) vx += 1;

      const moving = Math.abs(vx) > 0.05 || Math.abs(vz) > 0.05;
      if (moving) {
        const speed = 5.6 * dt;
        avatar.position.x = Math.max(-10, Math.min(10, avatar.position.x + vx * speed));
        avatar.position.z = Math.max(-10, Math.min(10, avatar.position.z + vz * speed));
        avatar.position.y = 0.35 + Math.abs(Math.sin(elapsed * 11)) * 0.12;
      } else {
        avatar.position.y = THREE.MathUtils.lerp(avatar.position.y, 0.35, 0.2);
      }

      // Proximity Check
      let found: NearbyZone = null;
      for (let i = 0; i < BOX_POSITIONS.length; i++) {
        const [bx, bz] = BOX_POSITIONS[i];
        if (Math.hypot(avatar.position.x - bx, avatar.position.z - bz) < 2.9) {
          found = { kind: "box", index: i };
          break;
        }
      }
      if (!found && Math.hypot(avatar.position.x - CAKE_POS[0], avatar.position.z - CAKE_POS[1]) < 3.0) {
        found = { kind: "cake" };
      }
      if (!found && Math.hypot(avatar.position.x - LANTERN_POS[0], avatar.position.z - LANTERN_POS[1]) < 2.8) {
        found = { kind: "lantern" };
      }
      if (!found && Math.hypot(avatar.position.x - BALLOON_POS[0], avatar.position.z - BALLOON_POS[1]) < 2.8) {
        found = { kind: "balloon" };
      }

      const key = found
        ? found.kind === "box"
          ? `box-${found.index}`
          : found.kind
        : "none";
      if (key !== lastZoneKey) {
        lastZoneKey = key;
        setNearby(found);
      }

      // Camera follow
      const desiredCam = new THREE.Vector3(
        avatar.position.x,
        avatar.position.y + 5.2,
        avatar.position.z + 8.8
      );
      camera.position.lerp(desiredCam, 0.08);
      camera.lookAt(avatar.position.x, avatar.position.y + 0.8, avatar.position.z);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.domElement.removeEventListener("pointerdown", onCanvasClick);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme.islandSkyDay, theme.islandSkyNight]);

  const handleJoystickMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    const mag = Math.min(1, Math.hypot(dx, dy));
    const angle = Math.atan2(dy, dx);
    joyVecRef.current = { x: Math.cos(angle) * mag, y: Math.sin(angle) * mag };
  };

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden select-none">
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      {/* Top HUD */}
      <div className="absolute top-16 left-3 right-3 sm:left-6 sm:right-6 z-20 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-[11px] text-white/85">
          Walk with Joystick or WASD &bull; Approach &amp; Tap Objects
        </div>

        <button
          onClick={() => setNightMode((n) => !n)}
          className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white"
        >
          {nightMode ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-indigo-300" />}
          <span>{nightMode ? "Daylight" : "Firefly Night"}</span>
        </button>
      </div>

      {/* Proximity Action Prompt (appears only when character walks near an object!) */}
      {nearby && (
        <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-20 w-[90%] max-w-sm rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-amber-200/30 p-4 text-center text-white shadow-2xl">
          {nearby.kind === "box" && (
            <>
              <p className="font-serif text-lg">Surprise Gift Box</p>
              <button
                onClick={() => openBoxRef.current(nearby.index)}
                className={`mt-2.5 w-full flex items-center justify-center gap-2 rounded-full py-2.5 text-xs uppercase tracking-[0.16em] font-semibold ${theme.buttonBg} ${theme.buttonText}`}
              >
                <Gift className="w-4 h-4" />
                Tap to Open
              </button>
            </>
          )}

          {nearby.kind === "cake" && (
            <>
              <p className="font-serif text-lg">Celebration Cake</p>
              {cakeStage === "unlit" && (
                <button
                  onClick={handleLightCandles}
                  className={`mt-2.5 w-full flex items-center justify-center gap-2 rounded-full py-2.5 text-xs uppercase tracking-[0.16em] font-semibold ${theme.buttonBg} ${theme.buttonText}`}
                >
                  <Flame className="w-4 h-4" />
                  Tap Candles to Light
                </button>
              )}
              {cakeStage === "lit" && (
                <div className="mt-2.5 flex gap-2">
                  <button
                    onClick={startMicBlow}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold ${theme.buttonBg} ${theme.buttonText}`}
                  >
                    <Mic className="w-3.5 h-3.5" />
                    {micListening ? "Blow Now!" : "Blow at Mic"}
                  </button>
                  <button
                    onClick={handleBlowCandles}
                    className="rounded-full border border-white/25 px-4 py-2.5 text-xs text-white"
                  >
                    Tap Blow
                  </button>
                </div>
              )}
              {cakeStage === "blown" && (
                <button
                  onClick={handleCutCake}
                  className={`mt-2.5 w-full flex items-center justify-center gap-2 rounded-full py-2.5 text-xs uppercase tracking-[0.16em] font-semibold ${theme.buttonBg} ${theme.buttonText}`}
                >
                  <Utensils className="w-4 h-4" />
                  Pick Up Knife &amp; Cut Cake!
                </button>
              )}
              {cakeStage === "cut" && (
                <p className="mt-2 text-xs text-amber-200">
                  Cake cut! Happy Birthday Pranavi! 🎉
                </p>
              )}
            </>
          )}

          {nearby.kind === "lantern" && (
            <>
              <p className="font-serif text-lg">Glowing Lantern Letter</p>
              <button
                onClick={() => {
                  setLanternOpen(true);
                  onPlayTrack(MUSIC_TRACKS.islandLantern);
                }}
                className={`mt-2.5 w-full rounded-full py-2.5 text-xs uppercase tracking-[0.16em] font-semibold ${theme.buttonBg} ${theme.buttonText}`}
              >
                Read Lantern Note 🏮
              </button>
            </>
          )}

          {nearby.kind === "balloon" && (
            <>
              <p className="font-serif text-lg">Hot Air Balloon Finale</p>
              <button
                onClick={() => {
                  setBalloonLaunched(true);
                  onPlayTrack(MUSIC_TRACKS.fireworksFinale);
                  confetti({ particleCount: 130, spread: 100, origin: { y: 0.4 } });
                }}
                className={`mt-2.5 w-full flex items-center justify-center gap-2 rounded-full py-2.5 text-xs uppercase tracking-[0.16em] font-semibold ${theme.buttonBg} ${theme.buttonText}`}
              >
                <Sparkles className="w-4 h-4" />
                {balloonLaunched ? "Fireworks Launched! 🎆" : "Launch Balloon & Fireworks"}
              </button>
            </>
          )}
        </div>
      )}

      {/* Fullscreen Gift Box Slideshow Modal */}
      <GiftBoxSlideshowModal box={activeBoxModal} onClose={handleCloseBoxModal} />

      {/* Lantern Note Modal */}
      {lanternOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLanternOpen(false)}
        >
          <div
            className="max-w-md w-full rounded-2xl bg-[#160812] border border-amber-200/30 p-6 text-center text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-2xl mb-3">🏮 Under the Stars</h3>
            <p className="font-serif italic text-lg text-rose-100/90 leading-relaxed">
              “Thank you for being my favorite person to walk through life with. Never forget how bright your light shines.”
            </p>
            <button
              onClick={() => setLanternOpen(false)}
              className="mt-5 text-xs uppercase tracking-[0.18em] text-amber-200 underline"
            >
              Return to Island
            </button>
          </div>
        </div>
      )}

      {/* Bottom Controls: Mobile Joystick + Road Step Back/Forward */}
      <div className="absolute bottom-5 left-4 right-4 z-20 flex items-end justify-between pointer-events-none">
        <div
          style={{ touchAction: "none" }}
          onPointerDown={handleJoystickMove}
          onPointerMove={(e) => {
            if (e.buttons > 0 || e.pointerType === "touch") handleJoystickMove(e);
          }}
          onPointerUp={() => (joyVecRef.current = { x: 0, y: 0 })}
          onPointerCancel={() => (joyVecRef.current = { x: 0, y: 0 })}
          onPointerLeave={() => (joyVecRef.current = { x: 0, y: 0 })}
          className="pointer-events-auto w-20 h-20 rounded-full bg-slate-950/65 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-xl cursor-grab active:cursor-grabbing"
          title="Drag to walk (or use WASD)"
        >
          <div className="w-8 h-8 rounded-full bg-white/30 border border-white/50 pointer-events-none" />
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={onPrevWorld}
            className="rounded-full bg-slate-950/75 backdrop-blur-md border border-white/20 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-white"
          >
            ← Story 2
          </button>
          <button
            onClick={onNextWorld}
            className={`rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.14em] font-semibold ${theme.buttonBg} ${theme.buttonText}`}
          >
            Reply →
          </button>
        </div>
      </div>
    </div>
  );
}
