import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";

// Color schemes for traffic supercars
const TRAFFIC_COLORS = [
  { body: 0xcc1100, spoiler: 0x880000 },
  { body: 0x225588, spoiler: 0x113355 },
  { body: 0x6d28d9, spoiler: 0x4c1d95 },
  { body: 0xddaa00, spoiler: 0x997700 },
  { body: 0x555555, spoiler: 0x222222 },
];

const LANES = [-42, -14, 14, 42];

// ── REUSED SHARED GEOMETRIES & MATERIALS (Zero GC / True Lag-Free) ───────────
const sharedShadowGeo = new THREE.PlaneGeometry(23, 36);
sharedShadowGeo.rotateX(-Math.PI / 2);
const sharedShadowMat = new THREE.MeshBasicMaterial({
  color: 0x02040a,
  transparent: true,
  opacity: 0.65,
  depthWrite: false,
});

const sharedBaseGeo = new THREE.BoxGeometry(20, 1.8, 33);
const sharedBaseMat = new THREE.MeshPhongMaterial({ color: 0x0b0f19, shininess: 40 });

const sharedBodyGeo = new THREE.BoxGeometry(18.2, 3.6, 28);
const sharedHoodGeo = new THREE.BoxGeometry(16.6, 1.8, 11.5);
const sharedCabinGeo = new THREE.BoxGeometry(12.2, 3.3, 12.5);
const sharedCabinMat = new THREE.MeshPhongMaterial({
  color: 0x050a18,
  specular: 0x38bdf8,
  shininess: 110,
});
const sharedWindshieldGeo = new THREE.BoxGeometry(11.4, 2.4, 4.6);
const sharedMirrorGeo = new THREE.BoxGeometry(1.8, 0.8, 1.4);

const sharedWingGeo = new THREE.BoxGeometry(20.4, 0.7, 3.8);
const sharedPillarGeo = new THREE.BoxGeometry(0.9, 3.4, 1.8);
const sharedPillarMat = new THREE.MeshPhongMaterial({ color: 0x1e293b, shininess: 60 });

const sharedTailLightGeo = new THREE.BoxGeometry(5.6, 1.1, 0.8);
const sharedTailBarGeo = new THREE.BoxGeometry(16.4, 0.45, 0.6);
const sharedHeadLightGeo = new THREE.BoxGeometry(4.4, 1.2, 0.8);
const sharedHeadLightMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });

const sharedBeamGeo = new THREE.PlaneGeometry(18, 48);
sharedBeamGeo.rotateX(-Math.PI / 2);
const sharedBeamMat = new THREE.MeshBasicMaterial({
  color: 0xfef08a,
  transparent: true,
  opacity: 0.06,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});

const sharedExhaustGeo = new THREE.CylinderGeometry(1.0, 1.2, 2.2, 10);
sharedExhaustGeo.rotateX(Math.PI / 2);
const sharedExhaustMat = new THREE.MeshPhongMaterial({ color: 0x64748b, shininess: 100 });

const sharedFlameGeo = new THREE.ConeGeometry(1.6, 9, 8);
sharedFlameGeo.rotateX(-Math.PI / 2);

const sharedWheelGeo = new THREE.CylinderGeometry(3.7, 3.7, 3.4, 16);
sharedWheelGeo.rotateZ(Math.PI / 2);
const sharedWheelMat = new THREE.MeshPhongMaterial({ color: 0x090d16, shininess: 25 });
const sharedRimGeo = new THREE.CylinderGeometry(2.2, 2.2, 3.6, 12);
sharedRimGeo.rotateZ(Math.PI / 2);
const sharedRimMat = new THREE.MeshPhongMaterial({
  color: 0x94a3b8,
  specular: 0xffffff,
  shininess: 120,
});

// Track module-level shared resources so unmount disposal never invalidates future mounts.
const SHARED_RESOURCES = new Set([
  sharedShadowGeo,
  sharedShadowMat,
  sharedBaseGeo,
  sharedBaseMat,
  sharedBodyGeo,
  sharedHoodGeo,
  sharedCabinGeo,
  sharedCabinMat,
  sharedWindshieldGeo,
  sharedMirrorGeo,
  sharedWingGeo,
  sharedPillarGeo,
  sharedPillarMat,
  sharedTailLightGeo,
  sharedTailBarGeo,
  sharedHeadLightGeo,
  sharedHeadLightMat,
  sharedBeamGeo,
  sharedBeamMat,
  sharedExhaustGeo,
  sharedExhaustMat,
  sharedFlameGeo,
  sharedWheelGeo,
  sharedWheelMat,
  sharedRimGeo,
  sharedRimMat,
]);

export default function ParticleNetwork({ isGameActive: controlledGameActive, onToggleGame } = {}) {
  const mountRef = useRef(null);
  const [internalGameActive, setInternalGameActive] = useState(false);
  const isGameActive = controlledGameActive !== undefined ? controlledGameActive : internalGameActive;
  const toggleGame = onToggleGame || (() => setInternalGameActive((prev) => !prev));
  const [hudData, setHudData] = useState({
    speed: 68,
    distance: "0.0",
    score: 0,
    isNitro: false,
    isBraking: false,
  });
  const [flashImpact, setFlashImpact] = useState(false);

  const isCrashedRef = useRef(false);
  const resetTimerRef = useRef(null);
  const isGameActiveRef = useRef(false);
  const startRenderRef = useRef(null);
  const gameControlRef = useRef({ setNitro: null, setBrake: null, resetSession: null });

  useEffect(() => {
    isGameActiveRef.current = isGameActive;
    if (isGameActive) {
      gameControlRef.current.resetSession?.();
      startRenderRef.current?.();
    }
  }, [isGameActive]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let isMounted = true;
    let animId = null;
    let cleanupThree = null;

    const timer = setTimeout(() => {
      if (!isMounted) return;
      cleanupThree = initThree();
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
        precision: "mediump",
        alpha: false,
      });

      let activePixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer.setPixelRatio(activePixelRatio);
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

      // ── 1. REALISTIC NIGHT SKYLINE (Scrolling Lit Skyscrapers + Beacons) ─────
      const gameGroup = new THREE.Group();
      const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.85);
      const dirLight = new THREE.DirectionalLight(0xffffff, 1.4);
      dirLight.position.set(45, 90, 60);
      const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.7);
      rimLight.position.set(-50, 40, -80);
      gameGroup.add(ambientLight, dirLight, rimLight);

      // Procedural skyscraper window texture (lit office/apartment grid)
      const createWindowTexture = (accentHex) => {
        const canvas = document.createElement("canvas");
        canvas.width = 64;
        canvas.height = 128;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#080d1a";
        ctx.fillRect(0, 0, 64, 128);
        for (let row = 4; row < 124; row += 8) {
          for (let col = 4; col < 60; col += 8) {
            const r = Math.random();
            if (r > 0.42) {
              ctx.fillStyle = r > 0.85 ? accentHex : r > 0.65 ? "#e2e8f0" : "#fbbf24";
              ctx.globalAlpha = 0.35 + Math.random() * 0.55;
              ctx.fillRect(col, row, 4, 5);
            }
          }
        }
        ctx.globalAlpha = 1;
        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        return tex;
      };

      const cityGroup = new THREE.Group();
      const BUILDING_COUNT = 16;
      const buildings = [];

      const winTexWarm = createWindowTexture("#f59e0b");
      const winTexCool = createWindowTexture("#38bdf8");
      const buildingMatWarm = new THREE.MeshLambertMaterial({ map: winTexWarm, emissive: 0x1e293b, emissiveIntensity: 0.35 });
      const buildingMatCool = new THREE.MeshLambertMaterial({ map: winTexCool, emissive: 0x0f172a, emissiveIntensity: 0.4 });
      const roofCapMat = new THREE.MeshLambertMaterial({ color: 0x0f172a });
      const beaconMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
      const beaconGeo = new THREE.SphereGeometry(1.3, 6, 6);

      const podiumMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
      const lobbyGlowMat = new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.45 });

      for (let i = 0; i < BUILDING_COUNT; i++) {
        const w = 36 + Math.random() * 34;
        const h = 80 + Math.random() * 120;
        const d = 36 + Math.random() * 34;

        const bGroup = new THREE.Group();
        const bGeo = new THREE.BoxGeometry(w, h, d);
        const building = new THREE.Mesh(bGeo, i % 2 === 0 ? buildingMatWarm : buildingMatCool);
        bGroup.add(building);

        // Ground-floor concrete podium & warm lobby entrance anchored into city ground
        const podiumGeo = new THREE.BoxGeometry(w + 8, 16, d + 8);
        const podiumMesh = new THREE.Mesh(podiumGeo, podiumMat);
        podiumMesh.position.y = -h / 2 + 6;
        bGroup.add(podiumMesh);

        const lobbyGeo = new THREE.BoxGeometry(w + 8.6, 3.2, d + 8.6);
        const lobbyMesh = new THREE.Mesh(lobbyGeo, lobbyGlowMat);
        lobbyMesh.position.y = -h / 2 + 4.5;
        bGroup.add(lobbyMesh);

        // Stepped penthouse tier + red aviation beacon
        const tierGeo = new THREE.BoxGeometry(w * 0.62, 12, d * 0.62);
        const tierMesh = new THREE.Mesh(tierGeo, roofCapMat);
        tierMesh.position.y = h / 2 + 6;
        bGroup.add(tierMesh);

        if (h > 130) {
          const beacon = new THREE.Mesh(beaconGeo, beaconMat);
          beacon.position.y = h / 2 + 13.5;
          bGroup.add(beacon);
        }

        const isLeft = i % 2 === 0;
        const x = isLeft ? -165 - Math.random() * 140 : 165 + Math.random() * 140;
        const z = 180 - Math.floor(i / 2) * 210;
        bGroup.position.set(x, h / 2 - 2, z);

        cityGroup.add(bGroup);
        buildings.push(bGroup);
      }
      gameGroup.add(cityGroup);

      // ── 2. Highway Streetlamps + Arm + Light Pools on Asphalt ──────────────
      const lampGroup = new THREE.Group();
      const LAMP_COUNT = 10;
      const lamps = [];

      const poleGeo = new THREE.CylinderGeometry(0.6, 0.9, 28, 8);
      const poleMat = new THREE.MeshLambertMaterial({ color: 0x475569 });
      const armGeo = new THREE.BoxGeometry(8, 0.7, 0.7);
      const bulbGeo = new THREE.BoxGeometry(3.5, 0.9, 2.0);
      const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const lampPoolGeo = new THREE.PlaneGeometry(34, 42);
      lampPoolGeo.rotateX(-Math.PI / 2);
      const lampPoolMat = new THREE.MeshBasicMaterial({
        color: 0xfde68a,
        transparent: true,
        opacity: 0.055,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      for (let i = 0; i < LAMP_COUNT; i++) {
        const zPos = 150 - i * 165;

        const lGroupL = new THREE.Group();
        const poleL = new THREE.Mesh(poleGeo, poleMat);
        poleL.position.y = 14;
        const armL = new THREE.Mesh(armGeo, poleMat);
        armL.position.set(4, 27.5, 0);
        const bulbL = new THREE.Mesh(bulbGeo, bulbMat);
        bulbL.position.set(7.5, 27, 0);
        const poolL = new THREE.Mesh(lampPoolGeo, lampPoolMat);
        poolL.position.set(14, 0.25, 0);
        lGroupL.add(poleL, armL, bulbL, poolL);
        lGroupL.position.set(-76, 0, zPos);

        const lGroupR = new THREE.Group();
        const poleR = new THREE.Mesh(poleGeo, poleMat);
        poleR.position.y = 14;
        const armR = new THREE.Mesh(armGeo, poleMat);
        armR.position.set(-4, 27.5, 0);
        const bulbR = new THREE.Mesh(bulbGeo, bulbMat);
        bulbR.position.set(-7.5, 27, 0);
        const poolR = new THREE.Mesh(lampPoolGeo, lampPoolMat);
        poolR.position.set(-14, 0.25, 0);
        lGroupR.add(poleR, armR, bulbR, poolR);
        lGroupR.position.set(76, 0, zPos);

        lampGroup.add(lGroupL, lGroupR);
        lamps.push(lGroupL, lGroupR);
      }
      gameGroup.add(lampGroup);

      // ── 3. City Ground Deck, Seawall & Coastal Water Surface ────────────────
      const waterGroup = new THREE.Group();
      const cityGroundGeo = new THREE.BoxGeometry(320, 2.4, 1800);
      const cityGroundMat = new THREE.MeshLambertMaterial({ color: 0x162033 });
      const groundLeft = new THREE.Mesh(cityGroundGeo, cityGroundMat);
      const groundRight = new THREE.Mesh(cityGroundGeo, cityGroundMat);
      groundLeft.position.set(-245, -1.4, -500);
      groundRight.position.set(245, -1.4, -500);

      const seawallGeo = new THREE.BoxGeometry(4, 3.2, 1800);
      const seawallMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
      const seawallL = new THREE.Mesh(seawallGeo, seawallMat);
      const seawallR = new THREE.Mesh(seawallGeo, seawallMat);
      seawallL.position.set(-87, -0.4, -500);
      seawallR.position.set(87, -0.4, -500);

      const waterGeo = new THREE.PlaneGeometry(500, 1800);
      const waterMat = new THREE.MeshLambertMaterial({
        color: 0x091224,
        side: THREE.DoubleSide,
      });

      const waterLeft = new THREE.Mesh(waterGeo, waterMat);
      const waterRight = new THREE.Mesh(waterGeo, waterMat);
      waterLeft.rotation.x = -Math.PI / 2;
      waterRight.rotation.x = -Math.PI / 2;
      waterLeft.position.set(-650, -2.8, -500);
      waterRight.position.set(650, -2.8, -500);

      // Subtle moon & horizon reflection
      const moonGeo = new THREE.CircleGeometry(18, 24);
      const moonMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.75 });
      const moonMesh = new THREE.Mesh(moonGeo, moonMat);
      moonMesh.position.set(-140, 175, -950);

      waterGroup.add(groundLeft, groundRight, seawallL, seawallR, waterLeft, waterRight, moonMesh);
      gameGroup.add(waterGroup);

      // ── 4. 4-Lane Asphalt Expressway, Guardrails, Shoulder & Trees ──────────
      const roadGroup = new THREE.Group();

      const roadGeo = new THREE.PlaneGeometry(142, 1800);
      const roadMat = new THREE.MeshLambertMaterial({
        color: 0x151d2e,
        side: THREE.DoubleSide,
      });
      const roadPlane = new THREE.Mesh(roadGeo, roadMat);
      roadPlane.rotation.x = -Math.PI / 2;
      roadPlane.position.set(0, 0, -500);
      roadGroup.add(roadPlane);

      const roadGlowGeo = new THREE.PlaneGeometry(170, 1000);
      const roadGlowMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.035,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const roadGlow = new THREE.Mesh(roadGlowGeo, roadGlowMat);
      roadGlow.rotation.x = -Math.PI / 2;
      roadGlow.position.set(0, 0.15, -350);
      roadGroup.add(roadGlow);

      // Concrete curbs + steel guardrails + embankment shoulders
      const shoulderGeo = new THREE.BoxGeometry(16, 1.5, 1800);
      const shoulderMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
      const shoulderLeft = new THREE.Mesh(shoulderGeo, shoulderMat);
      const shoulderRight = new THREE.Mesh(shoulderGeo, shoulderMat);
      shoulderLeft.position.set(-78, -0.5, -500);
      shoulderRight.position.set(78, -0.5, -500);
      roadGroup.add(shoulderLeft, shoulderRight);

      const curbGeo = new THREE.BoxGeometry(2.2, 2.8, 1800);
      const curbMat = new THREE.MeshLambertMaterial({ color: 0x64748b });
      const curbLeft = new THREE.Mesh(curbGeo, curbMat);
      const curbRight = new THREE.Mesh(curbGeo, curbMat);
      curbLeft.position.set(-70, 1.4, -500);
      curbRight.position.set(70, 1.4, -500);
      roadGroup.add(curbLeft, curbRight);

      // Solid outer edge lines
      const edgeLineGeo = new THREE.PlaneGeometry(1.2, 1800);
      const edgeLineMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.55 });
      const edgeL = new THREE.Mesh(edgeLineGeo, edgeLineMat);
      const edgeR = new THREE.Mesh(edgeLineGeo, edgeLineMat);
      edgeL.rotation.x = -Math.PI / 2;
      edgeR.rotation.x = -Math.PI / 2;
      edgeL.position.set(-60, 0.22, -500);
      edgeR.position.set(60, 0.22, -500);
      roadGroup.add(edgeL, edgeR);

      // Guardrail posts & roadside palm/pine silhouettes scrolling past
      const postGeo = new THREE.BoxGeometry(1.1, 3.8, 1.1);
      const postMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
      const trunkGeo = new THREE.CylinderGeometry(0.9, 1.3, 14, 6);
      const trunkMat = new THREE.MeshLambertMaterial({ color: 0x3f2e21 });
      const foliageGeo = new THREE.ConeGeometry(7.5, 18, 7);
      const foliageMat = new THREE.MeshLambertMaterial({ color: 0x0f3b2e });
      const roadsideProps = [];
      const PROP_COUNT = 14;

      for (let i = 0; i < PROP_COUNT; i++) {
        const zPos = 160 - i * 115;

        const propL = new THREE.Group();
        const postL = new THREE.Mesh(postGeo, postMat);
        postL.position.set(-68, 2.2, 0);
        propL.add(postL);

        const propR = new THREE.Group();
        const postR = new THREE.Mesh(postGeo, postMat);
        postR.position.set(68, 2.2, 0);
        propR.add(postR);

        if (i % 2 === 0) {
          const treeL = new THREE.Group();
          const tL = new THREE.Mesh(trunkGeo, trunkMat);
          tL.position.y = 7;
          const fL = new THREE.Mesh(foliageGeo, foliageMat);
          fL.position.y = 17;
          treeL.add(tL, fL);
          treeL.position.set(-83, -0.5, 0);
          propL.add(treeL);

          const treeR = new THREE.Group();
          const tR = new THREE.Mesh(trunkGeo, trunkMat);
          tR.position.y = 7;
          const fR = new THREE.Mesh(foliageGeo, foliageMat);
          fR.position.y = 17;
          treeR.add(tR, fR);
          treeR.position.set(83, -0.5, 0);
          propR.add(treeR);
        }

        propL.position.z = zPos;
        propR.position.z = zPos;
        roadGroup.add(propL, propR);
        roadsideProps.push(propL, propR);
      }

      // 3 Dashed lane dividers via InstancedMesh (2 draw calls instead of 48)
      const STRIPE_COUNT = 16;
      const stripeGeo = new THREE.PlaneGeometry(1.6, 18);
      stripeGeo.rotateX(-Math.PI / 2);
      const stripeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, side: THREE.DoubleSide });
      const centerStripeMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide });

      const laneStripeGroup = new THREE.Group();
      const whiteStripes = new THREE.InstancedMesh(stripeGeo, stripeMat, STRIPE_COUNT * 2);
      const yellowStripes = new THREE.InstancedMesh(stripeGeo, centerStripeMat, STRIPE_COUNT);
      const dummy = new THREE.Object3D();

      for (let i = 0; i < STRIPE_COUNT; i++) {
        const zPos = 160 - i * 100;
        dummy.position.set(-28, 0.28, zPos);
        dummy.updateMatrix();
        whiteStripes.setMatrixAt(i * 2, dummy.matrix);

        dummy.position.set(28, 0.28, zPos);
        dummy.updateMatrix();
        whiteStripes.setMatrixAt(i * 2 + 1, dummy.matrix);

        dummy.position.set(0, 0.28, zPos);
        dummy.updateMatrix();
        yellowStripes.setMatrixAt(i, dummy.matrix);
      }
      whiteStripes.instanceMatrix.needsUpdate = true;
      yellowStripes.instanceMatrix.needsUpdate = true;
      laneStripeGroup.add(whiteStripes, yellowStripes);
      roadGroup.add(laneStripeGroup);

      gameGroup.add(roadGroup);

      // ── 5. Zero-GC Realistic Supercar Builder ───────────────────────────────
      const createSupercar = (bodyHex, spoilerHex) => {
        const car = new THREE.Group();

        // Ground contact shadow
        const shadowMesh = new THREE.Mesh(sharedShadowGeo, sharedShadowMat);
        shadowMesh.position.set(0, 0.28, 0);
        car.add(shadowMesh);

        // Carbon splitter & lower chassis
        const baseMesh = new THREE.Mesh(sharedBaseGeo, sharedBaseMat);
        baseMesh.position.set(0, 2.0, 0);
        car.add(baseMesh);

        // Metallic sculpted body + sloped hood
        const bodyMat = new THREE.MeshPhongMaterial({
          color: bodyHex,
          specular: 0x94a3b8,
          shininess: 95,
        });
        const bodyMesh = new THREE.Mesh(sharedBodyGeo, bodyMat);
        bodyMesh.position.set(0, 4.3, -0.5);
        car.add(bodyMesh);

        const hoodMesh = new THREE.Mesh(sharedHoodGeo, bodyMat);
        hoodMesh.position.set(0, 5.2, -9.2);
        hoodMesh.rotation.x = 0.14;
        car.add(hoodMesh);

        // Tinted fastback cabin + sloped windshield + side mirrors
        const cabinMesh = new THREE.Mesh(sharedCabinGeo, sharedCabinMat);
        cabinMesh.position.set(0, 7.3, 0.2);
        car.add(cabinMesh);

        const windshieldMesh = new THREE.Mesh(sharedWindshieldGeo, sharedCabinMat);
        windshieldMesh.position.set(0, 6.8, -6.2);
        windshieldMesh.rotation.x = 0.42;
        car.add(windshieldMesh);

        const mirrorL = new THREE.Mesh(sharedMirrorGeo, bodyMat);
        const mirrorR = new THREE.Mesh(sharedMirrorGeo, bodyMat);
        mirrorL.position.set(-7.6, 6.3, -4.5);
        mirrorR.position.set(7.6, 6.3, -4.5);
        car.add(mirrorL, mirrorR);

        // Rear GT spoiler wing
        const wingMat = new THREE.MeshPhongMaterial({ color: spoilerHex, shininess: 80 });
        const wingMesh = new THREE.Mesh(sharedWingGeo, wingMat);
        wingMesh.position.set(0, 9.8, 12.8);

        const pLeft = new THREE.Mesh(sharedPillarGeo, sharedPillarMat);
        const pRight = new THREE.Mesh(sharedPillarGeo, sharedPillarMat);
        pLeft.position.set(-6.2, -1.7, 0);
        pRight.position.set(6.2, -1.7, 0);
        wingMesh.add(pLeft, pRight);
        car.add(wingMesh);

        // LED taillights + center light bar
        const tailLightMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
        const tlL = new THREE.Mesh(sharedTailLightGeo, tailLightMat);
        const tlR = new THREE.Mesh(sharedTailLightGeo, tailLightMat);
        const tlBar = new THREE.Mesh(sharedTailBarGeo, tailLightMat);
        tlL.position.set(-5.8, 4.9, 13.9);
        tlR.position.set(5.8, 4.9, 13.9);
        tlBar.position.set(0, 4.9, 13.95);
        car.add(tlL, tlR, tlBar);

        // Headlights + subtle asphalt headlight beam
        const hlL = new THREE.Mesh(sharedHeadLightGeo, sharedHeadLightMat);
        const hlR = new THREE.Mesh(sharedHeadLightGeo, sharedHeadLightMat);
        hlL.position.set(-5.8, 4.1, -14.8);
        hlR.position.set(5.8, 4.1, -14.8);
        car.add(hlL, hlR);

        const beamMesh = new THREE.Mesh(sharedBeamGeo, sharedBeamMat);
        beamMesh.position.set(0, 0.35, -38);
        car.add(beamMesh);

        // Dual exhaust tips & Nitro flames
        const exL = new THREE.Mesh(sharedExhaustGeo, sharedExhaustMat);
        const exR = new THREE.Mesh(sharedExhaustGeo, sharedExhaustMat);
        exL.position.set(-3.0, 2.2, 16.0);
        exR.position.set(3.0, 2.2, 16.0);
        car.add(exL, exR);

        const flameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92 });
        const flameLeft = new THREE.Mesh(sharedFlameGeo, flameMat);
        const flameRight = new THREE.Mesh(sharedFlameGeo, flameMat);
        flameLeft.position.set(-3.0, 2.2, 20.5);
        flameRight.position.set(3.0, 2.2, 20.5);
        car.add(flameLeft, flameRight);

        const wheels = [];

        [[-9.6, 3.7, -9.2], [9.6, 3.7, -9.2], [-9.6, 3.7, 9.2], [9.6, 3.7, 9.2]].forEach((pos) => {
          const wheelGroup = new THREE.Group();
          const tire = new THREE.Mesh(sharedWheelGeo, sharedWheelMat);
          const rim = new THREE.Mesh(sharedRimGeo, sharedRimMat);
          wheelGroup.add(tire, rim);
          wheelGroup.position.set(...pos);
          car.add(wheelGroup);
          wheels.push(wheelGroup);
        });

        return {
          group: car,
          wheels,
          bodyMesh,
          wingMesh,
          flameLeft,
          flameRight,
          tailLightMat,
        };
      };

      const playerCarObj = createSupercar(0x064e3b, 0x022c22);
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

      let sparksTimer = 0;
      const triggerCollisionSparks = (cx, cy, cz) => {
        sparksTimer = 1.6;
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
        sparkGeo.attributes.position.needsUpdate = true;
      };

      scene.add(gameGroup);

      // ── Player Controls & Realistic Physics Constants ───────────────────────
      const CRUISE_SPEED = 5.0; // ~120 KM/H
      const NITRO_SPEED = 11.25; // ~270 KM/H
      const BRAKE_SPEED = 1.4; // ~34 KM/H
      const START_SPEED = 2.8; // ~67 KM/H launch

      const player = {
        targetX: 0,
        currentX: 0,
        speed: START_SPEED,
        targetSpeed: CRUISE_SPEED,
        pitchX: 0,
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

      const setNitro = (active) => {
        if (!isGameActiveRef.current || isCrashedRef.current) return;
        if (active) {
          if (!player.isBraking) {
            player.isNitro = true;
            player.targetSpeed = NITRO_SPEED;
          }
        } else {
          player.isNitro = false;
          if (!player.isBraking) {
            player.targetSpeed = CRUISE_SPEED;
          }
        }
      };

      const setBrake = (active) => {
        if (!isGameActiveRef.current || isCrashedRef.current) return;
        if (active) {
          player.isBraking = true;
          player.isNitro = false;
          player.targetSpeed = BRAKE_SPEED;
          playerCarObj.tailLightMat.color.setHex(0xff0000);
        } else {
          player.isBraking = false;
          player.targetSpeed = CRUISE_SPEED;
          playerCarObj.tailLightMat.color.setHex(0xef4444);
        }
      };

      let distanceKm = 0;
      let launchOffsetZ = 0;
      const camLook = { x: 0, y: 20, z: 0 };

      const resetSession = () => {
        isCrashedRef.current = false;
        player.targetX = 0;
        player.currentX = 0;
        player.speed = START_SPEED;
        player.targetSpeed = CRUISE_SPEED;
        player.pitchX = 0;
        player.isNitro = false;
        player.isBraking = false;
        player.recoilX = 0;
        player.recoilZ = 0;
        player.spinY = 0;
        player.tiltZ = 0;
        distanceKm = 0;
        launchOffsetZ = 70;
        playerCarObj.tailLightMat.color.setHex(0xef4444);
        playerCarObj.group.position.set(0, 0, 75 + launchOffsetZ);
        playerCarObj.group.rotation.set(0, 0, 0);
      };

      gameControlRef.current = { setNitro, setBrake, resetSession };

      const keysHeld = { left: false, right: false };

      const onKeyDown = (e) => {
        const tag = e.target?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        if (isCrashedRef.current || !isGameActiveRef.current) return;
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
          keysHeld.left = true;
          player.targetX = Math.max(-42, player.targetX - 10);
        }
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
          keysHeld.right = true;
          player.targetX = Math.min(42, player.targetX + 10);
        }

        if (e.key === " " || e.code === "Space" || e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
          if (e.key === " " || e.code === "Space") e.preventDefault();
          setNitro(true);
        }

        if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
          if (e.key === "ArrowDown") e.preventDefault();
          setBrake(true);
        }
      };

      const onKeyUp = (e) => {
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keysHeld.left = false;
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keysHeld.right = false;
        if (e.key === " " || e.code === "Space" || e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
          setNitro(false);
        }
        if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
          setBrake(false);
        }
      };

      const onWindowBlur = () => {
        keysHeld.left = false;
        keysHeld.right = false;
        if (player.isNitro) setNitro(false);
        if (player.isBraking) setBrake(false);
      };

      const onMouseDown = (e) => {
        if (e.target?.closest?.("a, button, input, textarea, select")) return;
        setBrake(true);
      };

      const onMouseUp = () => {
        if (player.isBraking) {
          setBrake(false);
        }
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
      window.addEventListener("blur", onWindowBlur);

      const triggerInstantAutoRestart = () => {
        if (resetTimerRef.current) clearTimeout(resetTimerRef.current);

        resetTimerRef.current = setTimeout(() => {
          isCrashedRef.current = false;
          player.targetX = 0;
          player.currentX = 0;
          player.speed = START_SPEED;
          player.targetSpeed = CRUISE_SPEED;
          player.pitchX = 0;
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

      const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");

      const onResize = () => {
        if (!mount || mount.clientWidth === 0 || mount.clientHeight === 0) return;
        camera.aspect = mount.clientWidth / mount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        if (motionQuery?.matches && !isGameActiveRef.current) {
          renderer.render(scene, camera);
        }
      };
      window.addEventListener("resize", onResize);

      let isInViewport = true;
      const viewObserver =
        typeof IntersectionObserver !== "undefined"
          ? new IntersectionObserver(
              (entries) => {
                isInViewport = entries[0]?.isIntersecting ?? true;
                if (isInViewport) {
                  clock.getDelta();
                }
              },
              { threshold: 0.01 }
            )
          : null;
      viewObserver?.observe(mount);

      // ── NATIVE V-SYNC UNLOCKED RENDER LOOP (Smooth EMA + Adaptive DPR) ─────
      const clock = new THREE.Clock();
      let cameraShake = 0;
      let lastHudUpdate = 0;
      let lastHudSpeed = -1;
      let lastHudDist = "";
      let lastHudNitro = false;
      let lastHudBrake = false;
      let smoothedDelta = 1 / 60;
      let vibPhase = 0;
      let slowFrameCount = 0;
      const EMA_ALPHA = 0.25;

      const animate = () => {
        // Pause continuous loop when user prefers reduced motion and game is off
        if (motionQuery?.matches && !isGameActiveRef.current) {
          animId = null;
          minimalGroup.visible = true;
          gameGroup.visible = false;
          camera.position.set(0, 20, 160);
          camera.lookAt(0, 20, 0);
          renderer.render(scene, camera);
          return;
        }

        animId = requestAnimationFrame(animate);

        // Pause WebGL rendering if tab is hidden or hero scrolled offscreen
        if (document.hidden || !isInViewport) return;

        const rawDelta = clock.getDelta();
        const clampedDelta = Math.max(0.001, Math.min(0.033, rawDelta));
        smoothedDelta = smoothedDelta + (clampedDelta - smoothedDelta) * EMA_ALPHA;

        // Auto-adaptive pixel ratio for smooth FPS on low-end laptops
        if (activePixelRatio > 1) {
          if (rawDelta > 0.025) {
            slowFrameCount++;
            if (slowFrameCount > 24) {
              activePixelRatio = 1;
              renderer.setPixelRatio(1);
            }
          } else if (slowFrameCount > 0) {
            slowFrameCount--;
          }
        }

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

          camera.position.x = THREE.MathUtils.damp(camera.position.x, 0, 5.5, smoothedDelta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, 20, 5.5, smoothedDelta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, 160, 5.5, smoothedDelta);
          camLook.x = THREE.MathUtils.damp(camLook.x, 0, 5.5, smoothedDelta);
          camLook.y = THREE.MathUtils.damp(camLook.y, 20, 5.5, smoothedDelta);
          camLook.z = THREE.MathUtils.damp(camLook.z, 0, 5.5, smoothedDelta);
          camera.lookAt(camLook.x, camLook.y, camLook.z);
          if (Math.abs(camera.fov - 52) > 0.15) {
            camera.fov = THREE.MathUtils.damp(camera.fov, 52, 5, smoothedDelta);
            camera.updateProjectionMatrix();
          }

          renderer.render(scene, camera);
          return;
        }

        // ── MODE 2: GAME ON ───────────────────────────────────────────────────
        minimalGroup.visible = false;
        gameGroup.visible = true;

        // Smooth inertia-based acceleration / braking physics
        if (!isCrashedRef.current) {
          const accelRate = player.isBraking ? 6.5 : player.isNitro ? 2.4 : 1.8;
          player.speed = THREE.MathUtils.damp(player.speed, player.targetSpeed, accelRate, smoothedDelta);
          const speedKmh = player.speed * 24;
          distanceKm += (speedKmh / 3600) * smoothedDelta * 6;
        } else {
          player.speed = THREE.MathUtils.damp(player.speed, 0, 5.5, smoothedDelta);
        }

        // Throttle React state update and skip unchanged renders
        const now = performance.now();
        if (now - lastHudUpdate > 90) {
          lastHudUpdate = now;
          const currentSpeedKmh = isCrashedRef.current ? 0 : Math.round(player.speed * 24);
          const currentKm = distanceKm.toFixed(1);
          const nextNitro = player.isNitro && !isCrashedRef.current;
          const nextBrake = player.isBraking && !isCrashedRef.current;

          if (
            currentSpeedKmh !== lastHudSpeed ||
            currentKm !== lastHudDist ||
            nextNitro !== lastHudNitro ||
            nextBrake !== lastHudBrake
          ) {
            lastHudSpeed = currentSpeedKmh;
            lastHudDist = currentKm;
            lastHudNitro = nextNitro;
            lastHudBrake = nextBrake;
            setHudData({
              speed: currentSpeedKmh,
              distance: currentKm,
              score: Math.floor(distanceKm * 1000),
              isNitro: nextNitro,
              isBraking: nextBrake,
            });
          }
        }

        if (!isCrashedRef.current) {
          lamps.forEach((lamp) => {
            lamp.position.z += player.speed * frameScale;
            if (lamp.position.z > 165) {
              lamp.position.z -= LAMP_COUNT * 165;
            }
          });

          buildings.forEach((b) => {
            b.position.z += player.speed * frameScale;
            if (b.position.z > 210) {
              b.position.z -= (BUILDING_COUNT / 2) * 210;
            }
          });

          roadsideProps.forEach((prop) => {
            prop.position.z += player.speed * frameScale;
            if (prop.position.z > 160) {
              prop.position.z -= PROP_COUNT * 115;
            }
          });
        }

        starField.rotation.y += 0.0006 * frameScale;
        roadGlow.material.opacity = 0.03 + 0.02 * Math.sin(elapsed * 2.2);
        beaconMat.color.setRGB(0.75 + 0.25 * Math.sin(elapsed * 5), 0.1, 0.1);
        minParticleMat.opacity = 0.55 + 0.12 * Math.sin(elapsed * 1.1);
        sparkMat.size = 4.2 + 0.6 * Math.sin(elapsed * 2.5);
        sparkMat.opacity = 0.8 + 0.1 * Math.sin(elapsed * 1.5);

        if (!isCrashedRef.current) {
          if (keysHeld.left) player.targetX = Math.max(-42, player.targetX - 1.2 * frameScale);
          if (keysHeld.right) player.targetX = Math.min(42, player.targetX + 1.2 * frameScale);
          player.currentX = THREE.MathUtils.damp(player.currentX, player.targetX, 10, smoothedDelta);
          player.currentX = THREE.MathUtils.clamp(player.currentX, -42, 42);

          if (launchOffsetZ > 0.05) {
            launchOffsetZ = THREE.MathUtils.damp(launchOffsetZ, 0, 4.2, smoothedDelta);
          } else {
            launchOffsetZ = 0;
          }

          player.recoilZ *= Math.pow(0.85, frameScale);
          player.recoilX *= Math.pow(0.85, frameScale);
          playerCarObj.group.position.x = player.currentX + player.recoilX;
          playerCarObj.group.position.z = 75 + launchOffsetZ + player.recoilZ;

          const steeringDelta = (player.targetX - player.currentX) * 0.04;
          const launchPitch = launchOffsetZ > 4 ? 0.035 : 0;
          const targetPitch = player.isBraking ? -0.055 : player.isNitro ? 0.035 : launchPitch;
          player.pitchX = THREE.MathUtils.damp(player.pitchX, targetPitch, 7, smoothedDelta);
          playerCarObj.group.rotation.x = player.pitchX;
          playerCarObj.group.rotation.z = -steeringDelta * 0.18;
          playerCarObj.group.rotation.y = -steeringDelta * 0.22;

          playerCarObj.wheels.forEach((w) => (w.rotation.x += player.speed * 0.1 * frameScale));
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

        const isLaunching = launchOffsetZ > 6;
        const flameScale = (player.isNitro || isLaunching) && !isCrashedRef.current ? (isLaunching ? 1.2 : 1.6) : 0;
        playerCarObj.flameLeft.scale.set(flameScale, flameScale, flameScale);
        playerCarObj.flameRight.scale.set(flameScale, flameScale, flameScale);

        if (!isCrashedRef.current) {
          laneStripeGroup.position.z = (laneStripeGroup.position.z + player.speed * frameScale) % 100;
        }

        trafficCars.forEach((target, index) => {
          if (!isCrashedRef.current) {
            target.carObj.wheels.forEach((w) => (w.rotation.x += target.speed * 0.1 * frameScale));
            // Realistic relative speed: overtake when faster than traffic, fall behind when braking
            const relativeSpeed = player.speed - target.speed;
            target.carObj.group.position.z += relativeSpeed * frameScale + target.recoilZ * frameScale;
            target.carObj.group.position.x = target.baseX + target.recoilX;

            target.recoilX *= Math.pow(0.9, frameScale);
            target.recoilZ *= Math.pow(0.9, frameScale);

            if (target.carObj.group.position.z > 140 || target.carObj.group.position.z < -1200) {
              const randomLane = LANES[Math.floor(Math.random() * LANES.length)];
              const randomZ =
                target.carObj.group.position.z > 140
                  ? -650 - Math.random() * 450 - index * 220
                  : 120;
              const newColor = TRAFFIC_COLORS[Math.floor(Math.random() * TRAFFIC_COLORS.length)];

              target.carObj.bodyMesh.material.color.setHex(newColor.body);
              target.carObj.wingMesh.material.color.setHex(newColor.spoiler);

              target.baseX = randomLane;
              target.carObj.group.position.set(randomLane, 0, randomZ);
              target.speed = 2.6 + Math.random() * 1.2;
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

        if (sparksTimer > 0) {
          sparksTimer -= smoothedDelta;
          for (let i = 0; i < SPARK_COUNT; i++) {
            sparkPositions[i * 3] += sparkVelocities[i * 3] * frameScale;
            sparkPositions[i * 3 + 1] += sparkVelocities[i * 3 + 1] * frameScale;
            sparkPositions[i * 3 + 2] += sparkVelocities[i * 3 + 2] * frameScale;

            sparkVelocities[i * 3 + 1] -= 0.55 * frameScale;
            sparkVelocities[i * 3] *= Math.pow(0.94, frameScale);
            sparkVelocities[i * 3 + 2] *= Math.pow(0.94, frameScale);
          }
          sparkGeo.attributes.position.needsUpdate = true;
        }

        let shakeX = 0;
        let shakeY = 0;

        if (cameraShake > 0) {
          cameraShake -= 0.06 * frameScale;
          shakeX = (Math.random() - 0.5) * cameraShake * 8;
          shakeY = (Math.random() - 0.5) * cameraShake * 8;
        }

        const targetFov = THREE.MathUtils.clamp(52 + (player.speed - CRUISE_SPEED) * 1.8, 46, 64);
        if (Math.abs(camera.fov - targetFov) > 0.15) {
          camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 5, smoothedDelta);
          camera.updateProjectionMatrix();
        }

        vibPhase += player.speed * smoothedDelta * 3.2;
        const speedVibration = isCrashedRef.current ? 0 : Math.sin(vibPhase) * (player.speed * 0.03);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, player.currentX * 0.35 + shakeX, 6.5, smoothedDelta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, 46 + shakeY + speedVibration + Math.sin(elapsed * 1.1) * 0.7, 5.2, smoothedDelta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, 170 + (player.speed - CRUISE_SPEED) * 1.4 + shakeY * 0.02, 5.2, smoothedDelta);

        camLook.x = THREE.MathUtils.damp(camLook.x, player.currentX * 0.2, 6.5, smoothedDelta);
        camLook.y = THREE.MathUtils.damp(camLook.y, 4, 5.2, smoothedDelta);
        camLook.z = THREE.MathUtils.damp(camLook.z, -100, 5.2, smoothedDelta);
        camera.lookAt(camLook.x, camLook.y, camLook.z);

        renderer.render(scene, camera);
      };

      startRenderRef.current = () => {
        if (animId === null) {
          clock.getDelta();
          animate();
        }
      };

      animate();

      return () => {
        startRenderRef.current = null;
        gameControlRef.current = { setNitro: null, setBrake: null, resetSession: null };
        viewObserver?.disconnect();
        if (animId !== null) {
          cancelAnimationFrame(animId);
          animId = null;
        }
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("touchstart", onTouchMove);
        window.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("keyup", onKeyUp);
        window.removeEventListener("mousedown", onMouseDown);
        window.removeEventListener("mouseup", onMouseUp);
        window.removeEventListener("blur", onWindowBlur);
        window.removeEventListener("resize", onResize);

        scene.traverse((obj) => {
          if (obj.geometry && !SHARED_RESOURCES.has(obj.geometry)) {
            obj.geometry.dispose();
          }
          if (obj.material) {
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m) => {
                if (!SHARED_RESOURCES.has(m)) m.dispose();
              });
            } else if (!SHARED_RESOURCES.has(obj.material)) {
              obj.material.dispose();
            }
          }
        });

        winTexWarm.dispose();
        winTexCool.dispose();
        renderer.dispose();
        if (mount.contains(renderer.domElement)) {
          mount.removeChild(renderer.domElement);
        }
      };
    };

    return () => {
      isMounted = false;
      clearTimeout(timer);
      if (cleanupThree) cleanupThree();
      if (animId !== null) cancelAnimationFrame(animId);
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

      {/* TOP-RIGHT GAME ON / OFF TOGGLE ONLY */}
      <div className="absolute top-24 right-6 z-20 flex items-center gap-2 select-none">
        <button
          type="button"
          aria-pressed={isGameActive}
          aria-label={`Toggle 3D Supercar mini-game (${isGameActive ? "on" : "off"})`}
          onClick={toggleGame}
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

      {/* BOTTOM-LEFT COMPACT VERTICAL SHORTCUT STACK (Transparent + Animated) */}
      <AnimatePresence>
        {isGameActive && (
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-4 left-4 z-20 flex flex-col items-start gap-1 select-none"
          >
            <button
              type="button"
              onMouseDown={() => gameControlRef.current.setNitro?.(true)}
              onMouseUp={() => gameControlRef.current.setNitro?.(false)}
              onMouseLeave={() => gameControlRef.current.setNitro?.(false)}
              onTouchStart={(e) => {
                e.preventDefault();
                gameControlRef.current.setNitro?.(true);
              }}
              onTouchEnd={() => gameControlRef.current.setNitro?.(false)}
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md border text-[10px] font-semibold bg-transparent backdrop-blur-[2px] transition-colors ${
                hudData.isNitro
                  ? "bg-amber-500/20 border-amber-400/70 text-amber-300"
                  : "border-white/15 text-neutral-200 hover:border-amber-400/50 hover:text-amber-300"
              }`}
              title="Hold or press W / Space / ↑ to Speed Up"
            >
              <span>⚡ Speed</span>
              <kbd className="px-1 py-0.5 rounded bg-transparent border border-white/15 font-mono text-[9px] text-neutral-300">
                W / Space
              </kbd>
            </button>

            <button
              type="button"
              onMouseDown={() => gameControlRef.current.setBrake?.(true)}
              onMouseUp={() => gameControlRef.current.setBrake?.(false)}
              onMouseLeave={() => gameControlRef.current.setBrake?.(false)}
              onTouchStart={(e) => {
                e.preventDefault();
                gameControlRef.current.setBrake?.(true);
              }}
              onTouchEnd={() => gameControlRef.current.setBrake?.(false)}
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md border text-[10px] font-semibold bg-transparent backdrop-blur-[2px] transition-colors ${
                hudData.isBraking
                  ? "bg-red-500/20 border-red-400/70 text-red-300"
                  : "border-white/15 text-neutral-200 hover:border-red-400/50 hover:text-red-300"
              }`}
              title="Hold click or press S / ↓ to Brake"
            >
              <span>🛑 Brake</span>
              <kbd className="px-1 py-0.5 rounded bg-transparent border border-white/15 font-mono text-[9px] text-neutral-300">
                S / Click
              </kbd>
            </button>

            <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md border border-white/15 bg-transparent text-[10px] font-medium text-neutral-300 backdrop-blur-[2px]">
              <span>↔ Steer</span>
              <kbd className="px-1 py-0.5 rounded bg-transparent border border-white/15 font-mono text-[9px] text-neutral-300">
                A / D
              </kbd>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BOTTOM-CENTER LIVE SPEED & DISTANCE HUD (Animated) */}
      <AnimatePresence>
        {isGameActive && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-4 left-1/2 z-20 flex items-center gap-2.5 bg-transparent backdrop-blur-sm px-4 py-1.5 rounded-xl border border-white/15 text-white font-montserrat text-xs font-semibold pointer-events-none select-none shadow-lg whitespace-nowrap"
          >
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
            <span className="w-[1px] h-3 bg-white/20" />
            <span className="text-blue-400 font-bold">{hudData.distance} KM</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
