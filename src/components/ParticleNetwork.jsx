import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// Color schemes for traffic supercars
const TRAFFIC_COLORS = [
  { body: 0xcc1100, spoiler: 0x880000 },
  { body: 0x225588, spoiler: 0x113355 },
  { body: 0x228844, spoiler: 0x115522 },
  { body: 0xddaa00, spoiler: 0x997700 },
  { body: 0x555555, spoiler: 0x222222 },
];

const LANES = [-42, -14, 14, 42];

// ── REUSED SHARED GEOMETRIES & MATERIALS (Zero GC / True Lag-Free) ───────────
const sharedBaseGeo = new THREE.BoxGeometry(20, 3.5, 32);
const sharedBaseMat = new THREE.MeshBasicMaterial({ color: 0x090a0f });

const sharedBodyGeo = new THREE.BoxGeometry(18, 4.8, 26);
const sharedCabinGeo = new THREE.BoxGeometry(12.5, 3.8, 13);
const sharedCabinMat = new THREE.MeshBasicMaterial({ color: 0x020617 });

const sharedWingGeo = new THREE.BoxGeometry(20, 1.2, 4.2);
const sharedPillarGeo = new THREE.BoxGeometry(1.2, 3.8, 1.5);
const sharedPillarMat = new THREE.MeshBasicMaterial({ color: 0x334155 });

const sharedTailLightGeo = new THREE.BoxGeometry(6, 2.0, 1);
const sharedHeadLightGeo = new THREE.BoxGeometry(4.5, 1.8, 0.8);
const sharedHeadLightMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

const sharedFlameGeo = new THREE.ConeGeometry(2.2, 10, 6);
sharedFlameGeo.rotateX(-Math.PI / 2);

const sharedWheelGeo = new THREE.CylinderGeometry(3.8, 3.8, 3.5, 8);
sharedWheelGeo.rotateZ(Math.PI / 2);
const sharedWheelMat = new THREE.MeshBasicMaterial({ color: 0x020617 });

export default function ParticleNetwork() {
  const mountRef = useRef(null);
  const [isGameActive, setIsGameActive] = useState(false);
  const [hudData, setHudData] = useState({
    speed: 160,
    distance: 0,
    score: 0,
    isNitro: false,
    isBraking: false,
  });
  const [flashImpact, setFlashImpact] = useState(false);

  const isCrashedRef = useRef(false);
  const resetTimerRef = useRef(null);
  const isGameActiveRef = useRef(false);

  useEffect(() => {
    isGameActiveRef.current = isGameActive;
  }, [isGameActive]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let animId;
    const timer = setTimeout(() => {
      initThree();
    }, 20);

    const initThree = () => {
      // ── Scene & Camera Setup ───────────────────────────────────────────────
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x050814);
      scene.fog = new THREE.FogExp2(0x050814, 0.0017);

      const camera = new THREE.PerspectiveCamera(
        52,
        mount.clientWidth / mount.clientHeight,
        0.1,
        2000
      );
      camera.position.set(0, 48, 175);

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
        precision: "highp",
        alpha: true,
      });

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      mount.appendChild(renderer.domElement);

      // ── MINIMAL AMBIENT PARTICLES (Game OFF - Ultra-Light 18 Particles) ────
      const minimalGroup = new THREE.Group();
      const MINIMAL_PARTICLE_COUNT = 18;
      const minParticleGeo = new THREE.BufferGeometry();
      const minPositions = new Float32Array(MINIMAL_PARTICLE_COUNT * 3);
      const minOriginalPositions = new Float32Array(MINIMAL_PARTICLE_COUNT * 3);
      const minVelocities = [];

      for (let i = 0; i < MINIMAL_PARTICLE_COUNT; i++) {
        const px = (Math.random() - 0.5) * 280;
        const py = (Math.random() - 0.5) * 150 + 20;
        const pz = (Math.random() - 0.5) * 160;

        minPositions[i * 3] = px;
        minPositions[i * 3 + 1] = py;
        minPositions[i * 3 + 2] = pz;

        minOriginalPositions[i * 3] = px;
        minOriginalPositions[i * 3 + 1] = py;
        minOriginalPositions[i * 3 + 2] = pz;

        minVelocities.push({
          x: (Math.random() - 0.5) * 0.12,
          y: (Math.random() - 0.5) * 0.12,
          z: (Math.random() - 0.5) * 0.12,
        });
      }

      minParticleGeo.setAttribute("position", new THREE.BufferAttribute(minPositions, 3));
      const minParticleMat = new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: 2.8,
        transparent: true,
        opacity: 0.65,
        depthWrite: false, // Fast rendering without depth buffer writes
      });
      const minParticles = new THREE.Points(minParticleGeo, minParticleMat);
      minimalGroup.add(minParticles);
      scene.add(minimalGroup);

      const starGeo = new THREE.BufferGeometry();
      const starCount = 120;
      const starPositions = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        starPositions[i * 3] = (Math.random() - 0.5) * 800;
        starPositions[i * 3 + 1] = 80 + Math.random() * 220;
        starPositions[i * 3 + 2] = (Math.random() - 0.5) * 700 - 150;
      }
      starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
      const starMat = new THREE.PointsMaterial({
        color: 0x7dd3fc,
        size: 1.6,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const starField = new THREE.Points(starGeo, starMat);
      scene.add(starField);

      const mouse3D = { x: 0, y: 20, lerpX: 0, lerpY: 20 };

      // ── 1. ULTRA-LIGHT SKYSCRAPERS (8 Buildings) ─────────────────────────
      const gameGroup = new THREE.Group();
      const cityGroup = new THREE.Group();
      const BUILDING_COUNT = 8;

      const buildingMat = new THREE.MeshBasicMaterial({ color: 0x0a0f1d });
      const windowMatAmber = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.15 });
      const windowMatCyan = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.15 });

      for (let i = 0; i < BUILDING_COUNT; i++) {
        const w = 35 + Math.random() * 30;
        const h = 70 + Math.random() * 90;
        const d = 35 + Math.random() * 30;

        const bGroup = new THREE.Group();
        const bGeo = new THREE.BoxGeometry(w, h, d);
        const building = new THREE.Mesh(bGeo, buildingMat);
        bGroup.add(building);

        const winGeo = new THREE.BoxGeometry(w + 0.4, h * 0.6, d + 0.4);
        const winMesh = new THREE.Mesh(winGeo, i % 2 === 0 ? windowMatAmber : windowMatCyan);
        bGroup.add(winMesh);

        const isLeft = i % 2 === 0;
        const x = isLeft ? -240 - Math.random() * 100 : 240 + Math.random() * 100;
        const z = 150 - i * 180;
        bGroup.position.set(x, h / 2, z);

        cityGroup.add(bGroup);
      }
      gameGroup.add(cityGroup);

      // ── 2. GTA Streetlamp Posts (8 Lamps) ───────────────────────────────────
      const lampGroup = new THREE.Group();
      const LAMP_COUNT = 8;
      const lamps = [];

      const poleGeo = new THREE.CylinderGeometry(0.7, 1.0, 28, 6);
      const poleMat = new THREE.MeshBasicMaterial({ color: 0x334155 });
      const bulbGeo = new THREE.BoxGeometry(3.5, 1.2, 2.5);
      const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });

      for (let i = 0; i < LAMP_COUNT; i++) {
        const zPos = 150 - i * 180;

        const lGroupL = new THREE.Group();
        const poleL = new THREE.Mesh(poleGeo, poleMat);
        poleL.position.y = 14;
        const bulbL = new THREE.Mesh(bulbGeo, bulbMat);
        bulbL.position.set(3.5, 27, 0);
        lGroupL.add(poleL, bulbL);
        lGroupL.position.set(-78, 0, zPos);

        const lGroupR = new THREE.Group();
        const poleR = new THREE.Mesh(poleGeo, poleMat);
        poleR.position.y = 14;
        const bulbR = new THREE.Mesh(bulbGeo, bulbMat);
        bulbR.position.set(-3.5, 27, 0);
        lGroupR.add(poleR, bulbR);
        lGroupR.position.set(78, 0, zPos);

        lampGroup.add(lGroupL, lGroupR);
        lamps.push(lGroupL, lGroupR);
      }
      gameGroup.add(lampGroup);

      // ── 3. Coastal Water Surface ────────────────────────────────────────────
      const waterGroup = new THREE.Group();
      const waterGeo = new THREE.PlaneGeometry(500, 1600);
      const waterMat = new THREE.MeshBasicMaterial({ color: 0x0f172a, side: THREE.DoubleSide });

      const waterLeft = new THREE.Mesh(waterGeo, waterMat);
      const waterRight = new THREE.Mesh(waterGeo, waterMat);
      waterLeft.rotation.x = -Math.PI / 2;
      waterRight.rotation.x = -Math.PI / 2;
      waterLeft.position.set(-320, -2, -400);
      waterRight.position.set(320, -2, -400);
      waterGroup.add(waterLeft, waterRight);
      gameGroup.add(waterGroup);

      // ── 4. GTA Asphalt Highway & Concrete Curbs ─────────────────────────────
      const roadGroup = new THREE.Group();

      const roadGeo = new THREE.PlaneGeometry(140, 1600);
      const roadMat = new THREE.MeshBasicMaterial({ color: 0x1e293b, side: THREE.DoubleSide });
      const roadPlane = new THREE.Mesh(roadGeo, roadMat);
      roadPlane.rotation.x = -Math.PI / 2;
      roadPlane.position.set(0, 0, -400);
      roadGroup.add(roadPlane);

      const roadGlowGeo = new THREE.PlaneGeometry(180, 900);
      const roadGlowMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.05,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const roadGlow = new THREE.Mesh(roadGlowGeo, roadGlowMat);
      roadGlow.rotation.x = -Math.PI / 2;
      roadGlow.position.set(0, 0.2, -350);
      roadGroup.add(roadGlow);

      const curbGeo = new THREE.BoxGeometry(4, 3, 1600);
      const curbMat = new THREE.MeshBasicMaterial({ color: 0x475569 });
      const curbLeft = new THREE.Mesh(curbGeo, curbMat);
      const curbRight = new THREE.Mesh(curbGeo, curbMat);
      curbLeft.position.set(-72, 1.5, -400);
      curbRight.position.set(72, 1.5, -400);
      roadGroup.add(curbLeft, curbRight);

      const STRIPE_COUNT = 14;
      const stripeGeo = new THREE.PlaneGeometry(2.5, 20);
      const stripeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, side: THREE.DoubleSide });
      const stripesLeft = [];
      const stripesRight = [];

      for (let i = 0; i < STRIPE_COUNT; i++) {
        const zPos = 150 - i * 110;

        const sL = new THREE.Mesh(stripeGeo, stripeMat);
        sL.rotation.x = -Math.PI / 2;
        sL.position.set(-24, 0.3, zPos);
        roadGroup.add(sL);
        stripesLeft.push(sL);

        const sR = new THREE.Mesh(stripeGeo, stripeMat);
        sR.rotation.x = -Math.PI / 2;
        sR.position.set(24, 0.3, zPos);
        roadGroup.add(sR);
        stripesRight.push(sR);
      }

      gameGroup.add(roadGroup);

      // ── 5. Zero-GC Supercar Builder ─────────────────────────────────────────
      const createSupercar = (bodyHex, spoilerHex) => {
        const car = new THREE.Group();

        const baseMesh = new THREE.Mesh(sharedBaseGeo, sharedBaseMat);
        baseMesh.position.y = 2.5;
        car.add(baseMesh);

        const bodyMat = new THREE.MeshBasicMaterial({ color: bodyHex });
        const bodyMesh = new THREE.Mesh(sharedBodyGeo, bodyMat);
        bodyMesh.position.set(0, 5.2, -1);
        car.add(bodyMesh);

        const cabinMesh = new THREE.Mesh(sharedCabinGeo, sharedCabinMat);
        cabinMesh.position.set(0, 9.0, -2);
        car.add(cabinMesh);

        const wingMat = new THREE.MeshBasicMaterial({ color: spoilerHex });
        const wingMesh = new THREE.Mesh(sharedWingGeo, wingMat);
        wingMesh.position.set(0, 12.0, 12.0);

        const pLeft = new THREE.Mesh(sharedPillarGeo, sharedPillarMat);
        const pRight = new THREE.Mesh(sharedPillarGeo, sharedPillarMat);
        pLeft.position.set(-7, -2, 0);
        pRight.position.set(7, -2, 0);
        wingMesh.add(pLeft, pRight);
        car.add(wingMesh);

        const tailLightMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
        const tlL = new THREE.Mesh(sharedTailLightGeo, tailLightMat);
        const tlR = new THREE.Mesh(sharedTailLightGeo, tailLightMat);
        tlL.position.set(-5.8, 5.5, 15.2);
        tlR.position.set(5.8, 5.5, 15.2);
        car.add(tlL, tlR);

        const hlL = new THREE.Mesh(sharedHeadLightGeo, sharedHeadLightMat);
        const hlR = new THREE.Mesh(sharedHeadLightGeo, sharedHeadLightMat);
        hlL.position.set(-5.8, 4.8, -14.2);
        hlR.position.set(5.8, 4.8, -14.2);
        car.add(hlL, hlR);

        const flameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 });
        const flameLeft = new THREE.Mesh(sharedFlameGeo, flameMat);
        const flameRight = new THREE.Mesh(sharedFlameGeo, flameMat);
        flameLeft.position.set(-2.5, 2.5, 20.5);
        flameRight.position.set(2.5, 2.5, 20.5);
        car.add(flameLeft, flameRight);

        const auraMat = new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.18,
          depthWrite: false,
        });
        const aura = new THREE.Mesh(new THREE.TorusGeometry(16, 0.8, 10, 24), auraMat);
        aura.rotation.x = Math.PI / 2;
        aura.position.y = 6;
        car.add(aura);

        const wheels = [];

        [[-10.5, 3.8, -9], [10.5, 3.8, -9], [-10.5, 3.8, 9], [10.5, 3.8, 9]].forEach((pos) => {
          const wheel = new THREE.Mesh(sharedWheelGeo, sharedWheelMat);
          wheel.position.set(...pos);
          car.add(wheel);
          wheels.push(wheel);
        });

        return {
          group: car,
          wheels,
          bodyMesh,
          wingMesh,
          flameLeft,
          flameRight,
          tailLightMat,
          aura,
          auraMat,
        };
      };

      const playerCarObj = createSupercar(0x1e293b, 0x0f172a);
      playerCarObj.group.position.set(0, 0, 75);
      gameGroup.add(playerCarObj.group);

      // ── 6. Traffic Cars Engine (Sparse 2 Cars) ──────────────────────────────
      const TRAFFIC_COUNT = 2;
      const trafficCars = [];

      for (let i = 0; i < TRAFFIC_COUNT; i++) {
        const colorScheme = TRAFFIC_COLORS[i % TRAFFIC_COLORS.length];
        const carObj = createSupercar(colorScheme.body, colorScheme.spoiler);

        const randomLane = LANES[i % LANES.length];
        const startZ = -400 - i * 350 - Math.random() * 80;
        carObj.group.position.set(randomLane, 0, startZ);

        gameGroup.add(carObj.group);

        trafficCars.push({
          carObj,
          baseX: randomLane,
          speed: 2.0 + Math.random() * 1.5,
          recoilX: 0,
          recoilZ: 0,
        });
      }

      // ── 7. Spark FX Engine ──────────────────────────────────────────────────
      const SPARK_COUNT = 20;
      const sparkGeo = new THREE.BufferGeometry();
      const sparkPositions = new Float32Array(SPARK_COUNT * 3);
      const sparkVelocities = new Float32Array(SPARK_COUNT * 3);

      for (let i = 0; i < SPARK_COUNT; i++) {
        sparkPositions[i * 3] = 0;
        sparkPositions[i * 3 + 1] = -500;
        sparkPositions[i * 3 + 2] = 0;

        sparkVelocities[i * 3] = 0;
        sparkVelocities[i * 3 + 1] = 0;
        sparkVelocities[i * 3 + 2] = 0;
      }

      sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPositions, 3));
      const sparkMat = new THREE.PointsMaterial({
        color: 0xfde047,
        size: 4.5,
        transparent: true,
        opacity: 0.9,
      });

      const sparkParticles = new THREE.Points(sparkGeo, sparkMat);
      gameGroup.add(sparkParticles);

      const triggerCollisionSparks = (cx, cy, cz) => {
        for (let i = 0; i < SPARK_COUNT; i++) {
          sparkPositions[i * 3] = cx;
          sparkPositions[i * 3 + 1] = cy;
          sparkPositions[i * 3 + 2] = cz;

          const angle = Math.random() * Math.PI * 2;
          const force = Math.random() * 18 + 5;

          sparkVelocities[i * 3] = Math.cos(angle) * force;
          sparkVelocities[i * 3 + 1] = Math.random() * 14 + 4;
          sparkVelocities[i * 3 + 2] = Math.sin(angle) * force;
        }
      };

      scene.add(gameGroup);

      // ── Player Controls ─────────────────────────────────────────────────────
      const player = {
        targetX: 0,
        currentX: 0,
        speed: 5.8,
        isNitro: false,
        isBraking: false,
        recoilX: 0,
        recoilZ: 0,
        spinY: 0,
        tiltZ: 0,
      };

      const onMouseMove = (e) => {
        mouse3D.x = (e.clientX / window.innerWidth - 0.5) * 260;
        mouse3D.y = -(e.clientY / window.innerHeight - 0.5) * 140 + 20;

        if (!isGameActiveRef.current) return;
        if (isCrashedRef.current) return;
        player.targetX = (e.clientX / window.innerWidth - 0.5) * 80;
      };

      const onKeyDown = (e) => {
        if (isCrashedRef.current || !isGameActiveRef.current) return;
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") player.targetX = Math.max(-42, player.targetX - 25);
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") player.targetX = Math.min(44, player.targetX + 25);

        if (e.key === " " || e.code === "Space" || e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
          if (e.key === " " || e.code === "Space") e.preventDefault();
          if (!player.isBraking) {
            player.speed = 10.5;
            player.isNitro = true;
          }
        }
      };

      const onKeyUp = (e) => {
        if (e.key === " " || e.code === "Space" || e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
          if (!player.isBraking) {
            player.speed = 5.8;
            player.isNitro = false;
          }
        }
      };

      const onMouseDown = () => {
        if (!isGameActiveRef.current || isCrashedRef.current) return;
        player.isBraking = true;
        player.speed = 1.8;
        player.isNitro = false;
        playerCarObj.tailLightMat.color.setHex(0xff0000);
      };

      const onMouseUp = () => {
        if (!isGameActiveRef.current || isCrashedRef.current) return;
        player.isBraking = false;
        player.speed = 5.8;
        playerCarObj.tailLightMat.color.setHex(0xef4444);
      };

      const onTouchMove = (e) => {
        if (!e.touches || !e.touches[0]) return;
        const touch = e.touches[0];
        const rect = mount.getBoundingClientRect();
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;

        mouse3D.x = (x / rect.width) * 260 - 130;
        mouse3D.y = -(y / rect.height) * 140 + 70;

        if (isGameActiveRef.current && !isCrashedRef.current) {
          const normX = (x / rect.width) * 2 - 1;
          player.targetX = normX * 45;
        }
      };

      window.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("touchstart", onTouchMove, { passive: true });
      window.addEventListener("keydown", onKeyDown);
      window.addEventListener("keyup", onKeyUp);
      window.addEventListener("mousedown", onMouseDown);
      window.addEventListener("mouseup", onMouseUp);

      const triggerInstantAutoRestart = () => {
        if (resetTimerRef.current) clearTimeout(resetTimerRef.current);

        resetTimerRef.current = setTimeout(() => {
          isCrashedRef.current = false;
          player.targetX = 0;
          player.currentX = 0;
          player.speed = 5.8;
          player.isNitro = false;
          player.isBraking = false;
          player.recoilX = 0;
          player.recoilZ = 0;
          player.spinY = 0;
          player.tiltZ = 0;

          playerCarObj.tailLightMat.color.setHex(0xef4444);
          playerCarObj.group.position.set(0, 0, 75);
          playerCarObj.group.rotation.set(0, 0, 0);

          trafficCars.forEach((target, i) => {
            const lane = LANES[i % LANES.length];
            const startZ = -350 - i * 200;
            target.baseX = lane;
            target.carObj.group.position.set(lane, 0, startZ);
            target.carObj.group.rotation.set(0, 0, 0);
            target.recoilX = 0;
            target.recoilZ = 0;
          });

          setFlashImpact(false);
        }, 700);
      };

      const onResize = () => {
        if (!mount) return;
        camera.aspect = mount.clientWidth / mount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(mount.clientWidth, mount.clientHeight);
      };
      window.addEventListener("resize", onResize);

      // ── NATIVE V-SYNC UNLOCKED RENDER LOOP (144Hz Smooth EMA Filter) ──────
      const clock = new THREE.Clock();
      let cameraShake = 0;
      let distanceTraveled = 0;
      let lastHudUpdate = 0;
      let smoothedDelta = 1 / 60;
      const EMA_ALPHA = 0.2;

      const animate = () => {
        animId = requestAnimationFrame(animate);

        // Pause WebGL rendering if tab is hidden
        if (document.hidden) return;

        const rawDelta = clock.getDelta();
        const clampedDelta = Math.max(0.001, Math.min(0.05, rawDelta));
        smoothedDelta = smoothedDelta + (clampedDelta - smoothedDelta) * EMA_ALPHA;

        const elapsed = clock.elapsedTime;
        const frameScale = smoothedDelta * 60;

        // Smooth mouse lerp (frame-rate independent exponential decay)
        const mouseLerpFactor = 1 - Math.exp(-8.5 * smoothedDelta);
        mouse3D.lerpX += (mouse3D.x - mouse3D.lerpX) * mouseLerpFactor;
        mouse3D.lerpY += (mouse3D.y - mouse3D.lerpY) * mouseLerpFactor;

        // ── MODE 1: GAME OFF ──────────────────────────────────────────────────
        if (!isGameActiveRef.current) {
          minimalGroup.visible = true;
          gameGroup.visible = false;

          const posAttr = minParticleGeo.attributes.position;
          const returnFactor = 1 - Math.exp(-1.2 * smoothedDelta);

          for (let i = 0; i < MINIMAL_PARTICLE_COUNT; i++) {
            let px = posAttr.getX(i);
            let py = posAttr.getY(i);
            let pz = posAttr.getZ(i);

            const dx = px - mouse3D.lerpX;
            const dy = py - mouse3D.lerpY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 60) {
              const push = (60 - dist) * 0.05 * frameScale;
              px += (dx / (dist + 0.1)) * push;
              py += (dy / (dist + 0.1)) * push;
            }

            px += (minOriginalPositions[i * 3] - px) * returnFactor + minVelocities[i].x * frameScale;
            py += (minOriginalPositions[i * 3 + 1] - py) * returnFactor + minVelocities[i].y * frameScale;
            pz += minVelocities[i].z * frameScale;

            if (pz < -100 || pz > 100) minVelocities[i].z *= -1;

            posAttr.setXYZ(i, px, py, pz);
          }
          posAttr.needsUpdate = true;
          minimalGroup.rotation.y += 0.0012 * frameScale;
          starField.rotation.y += 0.0004 * frameScale;

          camera.position.set(0, 20, 160);
          camera.lookAt(0, 20, 0);

          renderer.render(scene, camera);
          return;
        }

        // ── MODE 2: GAME ON ───────────────────────────────────────────────────
        minimalGroup.visible = false;
        gameGroup.visible = true;

        if (!isCrashedRef.current) {
          distanceTraveled += player.speed * frameScale;
        }

        // Throttle React state update to preserve main-thread performance for 144Hz canvas
        if (Date.now() - lastHudUpdate > 80) {
          lastHudUpdate = Date.now();
          const currentSpeedKmh = isCrashedRef.current ? 0 : Math.round(player.speed * 26);
          const currentKm = (distanceTraveled / 800).toFixed(1);
          const currentScore = Math.floor(distanceTraveled * 12);
          setHudData({
            speed: currentSpeedKmh,
            distance: currentKm,
            score: currentScore,
            isNitro: player.isNitro && !isCrashedRef.current,
            isBraking: player.isBraking && !isCrashedRef.current,
          });
        }

        if (!isCrashedRef.current) {
          lamps.forEach((lamp) => {
            lamp.position.z += player.speed * frameScale;
            if (lamp.position.z > 150) {
              lamp.position.z -= LAMP_COUNT * 180;
            }
          });
        }

        starField.rotation.y += 0.0006 * frameScale;
        roadGlow.material.opacity = 0.04 + 0.03 * Math.sin(elapsed * 2.2);
        stripeMat.color.setHSL(0.56 + Math.sin(elapsed * 0.7) * 0.03, 0.55, 0.8);
        bulbMat.color.setHSL(0.12 + Math.sin(elapsed * 0.8) * 0.03, 0.9, 0.6);
        minParticleMat.opacity = 0.55 + 0.12 * Math.sin(elapsed * 1.1);
        sparkMat.size = 4.2 + 0.6 * Math.sin(elapsed * 2.5);
        sparkMat.opacity = 0.8 + 0.1 * Math.sin(elapsed * 1.5);

        if (!isCrashedRef.current) {
          player.currentX = THREE.MathUtils.damp(player.currentX, player.targetX, 10, smoothedDelta);
          player.currentX = THREE.MathUtils.clamp(player.currentX, -42, 42);

          player.recoilZ *= Math.pow(0.85, frameScale);
          player.recoilX *= Math.pow(0.85, frameScale);
          playerCarObj.group.position.x = player.currentX + player.recoilX;
          playerCarObj.group.position.z = 75 + player.recoilZ;

          const steeringDelta = (player.targetX - player.currentX) * 0.04;
          playerCarObj.group.rotation.z = -steeringDelta * 0.18;
          playerCarObj.group.rotation.y = -steeringDelta * 0.22;

          playerCarObj.wheels.forEach((w) => (w.rotation.x += player.speed * 0.08 * frameScale));
        } else {
          player.spinY += 0.38 * frameScale;
          player.tiltZ += 0.22 * frameScale;
          player.recoilZ *= Math.pow(0.92, frameScale);
          player.recoilX *= Math.pow(0.92, frameScale);

          playerCarObj.group.rotation.y = player.spinY;
          playerCarObj.group.rotation.z = Math.sin(player.tiltZ) * 0.45;
          playerCarObj.group.position.x += player.recoilX * 0.1 * frameScale;
          playerCarObj.group.position.z = 75 + player.recoilZ;
        }

        const flameScale = player.isNitro && !isCrashedRef.current ? 1.6 : 0;
        playerCarObj.flameLeft.scale.set(flameScale, flameScale, flameScale);
        playerCarObj.flameRight.scale.set(flameScale, flameScale, flameScale);
        playerCarObj.aura.material.opacity = player.isNitro && !isCrashedRef.current ? 0.3 : 0.16 + 0.04 * Math.sin(elapsed * 2.4);
        playerCarObj.aura.scale.setScalar(player.isNitro && !isCrashedRef.current ? 1.16 : 1.0);
        playerCarObj.aura.rotation.z += 0.02 * frameScale;

        if (!isCrashedRef.current) {
          stripesLeft.forEach((s) => {
            s.position.z += player.speed * frameScale;
            if (s.position.z > 150) s.position.z -= STRIPE_COUNT * 110;
          });
          stripesRight.forEach((s) => {
            s.position.z += player.speed * frameScale;
            if (s.position.z > 150) s.position.z -= STRIPE_COUNT * 110;
          });
        }

        trafficCars.forEach((target, index) => {
          if (!isCrashedRef.current) {
            target.carObj.wheels.forEach((w) => (w.rotation.x += player.speed * 0.08 * frameScale));
            target.carObj.group.position.z += player.speed * 0.25 * frameScale + target.recoilZ * frameScale;
            target.carObj.group.position.x = target.baseX + target.recoilX;

            target.recoilX *= Math.pow(0.9, frameScale);
            target.recoilZ *= Math.pow(0.9, frameScale);

            if (target.carObj.group.position.z > 130) {
              const randomLane = LANES[Math.floor(Math.random() * LANES.length)];
              const randomZ = -500 - Math.random() * 400 - index * 250;
              const newColor = TRAFFIC_COLORS[Math.floor(Math.random() * TRAFFIC_COLORS.length)];

              target.carObj.bodyMesh.material.color.setHex(newColor.body);
              target.carObj.wingMesh.material.color.setHex(newColor.spoiler);

              target.baseX = randomLane;
              target.carObj.group.position.set(randomLane, 0, randomZ);
              target.speed = 1.8 + Math.random() * 2.0;
            }

            const dx = Math.abs(playerCarObj.group.position.x - target.carObj.group.position.x);
            const dz = Math.abs(playerCarObj.group.position.z - target.carObj.group.position.z);

            if (dx < 22 && dz < 32 && !isCrashedRef.current) {
              isCrashedRef.current = true;
              setFlashImpact(true);

              triggerCollisionSparks(
                (playerCarObj.group.position.x + target.carObj.group.position.x) / 2,
                6,
                (playerCarObj.group.position.z + target.carObj.group.position.z) / 2
              );

              const hitSide = playerCarObj.group.position.x > target.carObj.group.position.x ? 1 : -1;
              player.recoilX = hitSide * 28;
              player.recoilZ = 32;

              target.recoilZ = -42;
              target.recoilX = -hitSide * 22;
              target.carObj.group.rotation.y = hitSide * 1.8;

              cameraShake = 2.6;

              triggerInstantAutoRestart();
            }
          } else {
            target.carObj.group.position.x += target.recoilX * 0.1 * frameScale;
            target.carObj.group.position.z += target.recoilZ * 0.1 * frameScale;
            target.recoilX *= Math.pow(0.92, frameScale);
            target.recoilZ *= Math.pow(0.92, frameScale);
          }
        });

        for (let i = 0; i < SPARK_COUNT; i++) {
          sparkPositions[i * 3] += sparkVelocities[i * 3] * frameScale;
          sparkPositions[i * 3 + 1] += sparkVelocities[i * 3 + 1] * frameScale;
          sparkPositions[i * 3 + 2] += sparkVelocities[i * 3 + 2] * frameScale;

          sparkVelocities[i * 3 + 1] -= 0.55 * frameScale;
          sparkVelocities[i * 3] *= Math.pow(0.94, frameScale);
          sparkVelocities[i * 3 + 2] *= Math.pow(0.94, frameScale);
        }
        sparkGeo.attributes.position.needsUpdate = true;

        let shakeX = 0;
        let shakeY = 0;

        if (cameraShake > 0) {
          cameraShake -= 0.06 * frameScale;
          shakeX = (Math.random() - 0.5) * cameraShake * 8;
          shakeY = (Math.random() - 0.5) * cameraShake * 8;
        }

        camera.position.x = THREE.MathUtils.damp(camera.position.x, player.currentX * 0.35 + shakeX, 8, smoothedDelta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, 46 + shakeY + Math.sin(elapsed * 1.1) * 1.1, 8, smoothedDelta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, 170 + Math.sin(elapsed * 0.7) * 1.4 + shakeY * 0.02, 6.4, smoothedDelta);
        camera.lookAt(player.currentX * 0.2, 4, -100);

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("touchstart", onTouchMove);
        window.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("keyup", onKeyUp);
        window.removeEventListener("mousedown", onMouseDown);
        window.removeEventListener("mouseup", onMouseUp);
        window.removeEventListener("resize", onResize);

        scene.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m) => m.dispose());
            } else {
              obj.material.dispose();
            }
          }
        });

        renderer.dispose();
        if (mount.contains(renderer.domElement)) {
          mount.removeChild(renderer.domElement);
        }
      };
    };

    return () => {
      clearTimeout(timer);
      if (animId) cancelAnimationFrame(animId);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  return (
    <>
      {/* Canvas Element */}
      <div
        ref={mountRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Screen Impact Flash Overlay on Collision */}
      {flashImpact && isGameActive && (
        <div className="absolute inset-0 z-30 bg-red-500/15 pointer-events-none animate-ping duration-300" />
      )}

      {/* GAME MODE ON / OFF TOGGLE BUTTON (CLASSIC ELECTRIC BLUE THEME) */}
      <div className="absolute top-24 right-6 z-20 flex items-center gap-2 select-none">
        <button
          onClick={() => setIsGameActive((prev) => !prev)}
          className={`group relative flex items-center gap-2.5 px-4 py-2 rounded-full border text-xs font-bold transition-all duration-300 shadow-xl backdrop-blur-md hover:scale-105 active:scale-95 ${
            isGameActive
              ? "bg-blue-600 text-white border-blue-400 hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.8)]"
              : "bg-zinc-950/90 text-neutral-200 border-zinc-800 hover:border-blue-500/60 hover:text-blue-300 shadow-[0_0_15px_rgba(0,0,0,0.8)]"
          }`}
        >
          <span className="text-base inline-block group-hover:scale-110 transition-transform duration-200">🎮</span>
          <span className="tracking-wide uppercase font-extrabold">GAME: {isGameActive ? "ON" : "OFF"}</span>
          <div
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              isGameActive
                ? "bg-emerald-400 shadow-[0_0_10px_#34d399]"
                : "bg-blue-400 shadow-[0_0_10px_#60a5fa]"
            }`}
          />

          {/* Inviting Portfolio-Themed Tooltip Badge when Game is OFF */}
          {!isGameActive && (
            <span className="absolute -bottom-8 right-0 bg-blue-500/10 text-blue-300 border border-blue-500/30 text-[10px] font-extrabold px-3 py-0.5 rounded-full whitespace-nowrap backdrop-blur-md shadow-md tracking-wider">
              Play 3D Supercar 🏎️
            </span>
          )}
        </button>
      </div>

      {/* Minimal Sleek Speed & Distance HUD Overlay (Visible when Game ON) */}
      {isGameActive && (
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3 bg-black/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-800 text-white font-montserrat text-xs font-semibold pointer-events-none select-none shadow-xl">
          <span className="text-cyan-400 font-extrabold tracking-wider">{hudData.speed} KM/H</span>
          {hudData.isBraking ? (
            <span className="text-[10px] font-black px-2 py-0.5 bg-red-500/25 text-red-400 rounded border border-red-500/50 animate-pulse tracking-widest">
              BRAKING
            </span>
          ) : hudData.isNitro ? (
            <span className="text-[10px] font-black px-1.5 py-0.5 bg-amber-500/20 text-amber-400 rounded border border-amber-500/40 animate-pulse">
              NITRO
            </span>
          ) : null}
          <span className="w-[1px] h-3 bg-slate-700" />
          <span className="text-blue-400 font-bold">{hudData.distance} KM</span>
        </div>
      )}
    </>
  );
}
