import { useEffect, useRef } from "react";

/**
 * Hero-Motiv "Prüfraster": Ein Feld aus Unterlagen-Platten, über das eine Prüfleiste läuft.
 * Jede geprüfte Platte bekommt einen Punkt: grün = erfüllt, bernstein = teilweise.
 * Wo eine Platte fehlt, leuchtet die Lücke rot auf.
 * - three.js wird erst nachgeladen, wenn der Hero sichtbar ist (eigener Chunk)
 * - ohne WebGL bleibt ein ruhiges CSS-Raster stehen
 * - bei "Bewegung reduzieren" wird ein einzelnes Standbild gezeichnet
 */

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOut = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);

const COLS = 14;
const ROWS = 9;
const SX = 1.02;
const SZ = 1.3;
const PW = 0.8;
const PD = 1.06;
const SCAN = 7.5; // Sekunden für einen Durchlauf
const HOLD = 3.2;
const FADE = 1.1;
const CYCLE = SCAN + HOLD + FADE;

type Kind = "ok" | "warn" | "gap";

export default function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      try {
        // Ohne WebGL gar nicht erst laden
        const probe = document.createElement("canvas");
        if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) throw new Error("no webgl");

        const THREE = await import("three");
        const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
        const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
        if (disposed) return;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        host.appendChild(renderer.domElement);

        const BG = new THREE.Color("#09090a");
        const scene = new THREE.Scene();
        scene.background = BG;
        const fog = new THREE.Fog(BG, 10, 24);
        scene.fog = fog;
        const pmrem = new THREE.PMREMGenerator(renderer);
        const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environment = env;
        scene.environmentIntensity = 0.7;

        const trash: { dispose(): void }[] = [env, pmrem];
        const plateMat = new THREE.MeshStandardMaterial({ color: "#26272b", metalness: 0.7, roughness: 0.36 });
        const plateGeo = new RoundedBoxGeometry(PW, 0.07, PD, 2, 0.02);
        const ledGeo = new THREE.BoxGeometry(0.11, 0.02, 0.11);
        const ledMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const barGeo = new THREE.BoxGeometry(0.035, 0.035, ROWS * SZ + 1.6);
        const barMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const sheetGeo = new THREE.PlaneGeometry(ROWS * SZ + 1.6, 2.4);
        const sheetMat = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.05,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        const gapGlowGeo = new THREE.PlaneGeometry(PW, PD);
        const frameGeo = new THREE.EdgesGeometry(new THREE.PlaneGeometry(PW, PD));
        trash.push(plateMat, plateGeo, ledGeo, ledMat, barGeo, barMat, sheetGeo, sheetMat, gapGlowGeo, frameGeo);

        // Feld aufbauen
        const rnd = seeded(20270120);
        const cells: { x: number; z: number; kind: Kind; ph: number }[] = [];
        for (let c = 0; c < COLS; c++) {
          for (let r = 0; r < ROWS; r++) {
            const v = rnd();
            const kind: Kind = v < 0.065 ? "gap" : v < 0.2 ? "warn" : "ok";
            cells.push({ x: (c - (COLS - 1) / 2) * SX, z: (r - (ROWS - 1) / 2) * SZ, kind, ph: rnd() * Math.PI * 2 });
          }
        }
        const solid = cells.filter((c) => c.kind !== "gap");
        const gaps = cells.filter((c) => c.kind === "gap");

        const group = new THREE.Group();
        scene.add(group);

        const plates = new THREE.InstancedMesh(plateGeo, plateMat, solid.length);
        const leds = new THREE.InstancedMesh(ledGeo, ledMat, solid.length);
        const OK = new THREE.Color("#4ade80");
        const WARN = new THREE.Color("#f59e0b");
        solid.forEach((c, i) => leds.setColorAt(i, c.kind === "warn" ? WARN : OK));
        group.add(plates, leds);

        const gapParts = gaps.map((c) => {
          const glowMat = new THREE.MeshBasicMaterial({
            color: "#ef4444",
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });
          const lineMat = new THREE.LineBasicMaterial({ color: "#ef4444", transparent: true, opacity: 0.15 });
          trash.push(glowMat, lineMat);
          const glow = new THREE.Mesh(gapGlowGeo, glowMat);
          glow.rotation.x = -Math.PI / 2;
          glow.position.set(c.x, -0.02, c.z);
          const frame = new THREE.LineSegments(frameGeo, lineMat);
          frame.rotation.x = -Math.PI / 2;
          frame.position.set(c.x, 0.0, c.z);
          group.add(glow, frame);
          return { c, glowMat, lineMat };
        });

        const bar = new THREE.Mesh(barGeo, barMat);
        const sheet = new THREE.Mesh(sheetGeo, sheetMat);
        sheet.rotation.y = Math.PI / 2;
        group.add(bar, sheet);

        const key = new THREE.DirectionalLight(0xffffff, 3.2);
        key.position.set(-5, 8, 6);
        const rim = new THREE.DirectionalLight(0xdfe8ff, 2.6);
        rim.position.set(6, 3, -7);
        scene.add(key, rim, new THREE.AmbientLight(0xffffff, 0.1));

        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
        const xMin = -((COLS - 1) / 2) * SX - 0.9;
        const xMax = ((COLS - 1) / 2) * SX + 0.9;
        const dummy = new THREE.Object3D();
        let camDist = 17;
        let camY = 9;

        const resize = () => {
          const w = host.clientWidth;
          const h = host.clientHeight;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          const narrow = w < 820;
          if (narrow) {
            group.position.set(0.4, 0, -3.2);
            camDist = 12.5;
            camY = 9.5;
          } else {
            group.position.set(4.4, -0.4, 0.4);
            camDist = 15.5;
            camY = 8.6;
          }
          fog.near = camDist - 4;
          fog.far = camDist + 11;
          camera.updateProjectionMatrix();
        };

        let mx = 0;
        let my = 0;
        const onMouse = (e: MouseEvent) => {
          mx = e.clientX / window.innerWidth - 0.5;
          my = e.clientY / window.innerHeight - 0.5;
        };

        const draw = (t: number) => {
          const ph = t % CYCLE;
          const scanX = xMin + (xMax - xMin) * clamp01(ph / SCAN);
          const fading = ph > SCAN + HOLD ? (ph - SCAN - HOLD) / FADE : 0; // 0..1
          const vis = 1 - easeOut(fading);

          // Prüfleiste: läuft über das Feld, blendet in der Haltephase aus
          const barOn = ph < SCAN ? 1 : Math.max(0, 1 - (ph - SCAN) / 0.6);
          bar.position.set(scanX, 0.55, 0);
          sheet.position.set(scanX, 0.6, 0);
          bar.visible = sheet.visible = barOn > 0.01;
          sheetMat.opacity = 0.06 * barOn;

          solid.forEach((c, i) => {
            const since = (scanX - c.x) / ((xMax - xMin) / SCAN); // Sekunden seit Erfassung
            const hit = ph < SCAN + HOLD + FADE && since > 0 ? 1 : 0;
            const lift = hit ? Math.exp(-since * 3) * Math.sin(Math.min(since, 1) * Math.PI) * 0.35 : 0;
            const breathe = reduce ? 0 : Math.sin(t * 0.6 + c.ph + c.x * 0.25) * 0.03;
            const y = breathe + lift * vis + (c.kind === "warn" && hit ? 0.06 * vis : 0);
            dummy.position.set(c.x, y, c.z);
            dummy.rotation.set(0, 0, 0);
            dummy.scale.set(1, 1, 1);
            dummy.updateMatrix();
            plates.setMatrixAt(i, dummy.matrix);

            const s = hit ? easeOut(since * 2.5) * vis : 0;
            dummy.position.set(c.x - PW / 2 + 0.16, y + 0.045, c.z - PD / 2 + 0.16);
            dummy.scale.set(s || 0.0001, 1, s || 0.0001);
            dummy.updateMatrix();
            leds.setMatrixAt(i, dummy.matrix);
          });
          plates.instanceMatrix.needsUpdate = true;
          leds.instanceMatrix.needsUpdate = true;

          gapParts.forEach(({ c, glowMat, lineMat }) => {
            const since = (scanX - c.x) / ((xMax - xMin) / SCAN);
            const on = since > 0 ? easeOut(since * 1.5) * vis : 0;
            const pulse = reduce ? 1 : 0.75 + 0.25 * Math.sin(t * 2.4 + c.ph);
            glowMat.opacity = 0.55 * on * pulse;
            lineMat.opacity = 0.15 + 0.85 * on;
          });

          const p = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2);
          group.rotation.y = -0.62 + mx * 0.12 + (reduce ? 0 : Math.sin(t * 0.05) * 0.05);
          camera.position.set(0, camY - my * 0.8 + p * 1.5, camDist - p * 2);
          camera.lookAt(0, -0.6, 0);
          renderer.render(scene, camera);
        };

        const STILL = SCAN + 1.5; // Standbild: Durchlauf abgeschlossen, alle Befunde sichtbar
        const clock = new THREE.Clock();
        let raf = 0;
        const loop = () => {
          if (!document.hidden && window.scrollY < window.innerHeight * 1.2) draw(clock.getElapsedTime() + 0.4);
          raf = requestAnimationFrame(loop);
        };
        const onResize = () => {
          resize();
          if (reduce) draw(STILL);
        };
        resize();
        window.addEventListener("resize", onResize);
        if (reduce) {
          draw(STILL);
        } else {
          window.addEventListener("mousemove", onMouse, { passive: true });
          loop();
        }
        host.dataset.ready = "1";

        cleanup = () => {
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", onResize);
          window.removeEventListener("mousemove", onMouse);
          trash.forEach((d) => d.dispose());
          plates.dispose();
          leds.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        host.dataset.ready = "fallback";
      }
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={hostRef} className="hero-scene" aria-hidden="true" />;
}
