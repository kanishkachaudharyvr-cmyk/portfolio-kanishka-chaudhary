import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TOOLKIT_ITEMS, type ToolkitItem } from "@/data/portfolio";
import { usePortfolioUI } from "@/context/PortfolioUIContext";

gsap.registerPlugin(ScrollTrigger);

const KEY_ITEMS: ToolkitItem[] = TOOLKIT_ITEMS.slice(0, 24);

function createKeycapTexture(item: ToolkitItem): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = item.color;
  ctx.fillRect(0, 0, 256, 256);

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "rgba(255,255,255,0.22)");
  grad.addColorStop(0.55, "rgba(255,255,255,0.03)");
  grad.addColorStop(1, "rgba(0,0,0,0.22)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(20, 20, 216, 216, 28);
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 76px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(item.abbr, 128, 120);

  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.font = "600 28px 'JetBrains Mono', monospace";
  ctx.fillText(`[${item.keyHint}]`, 128, 198);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function drawSevenSegment(canvas: HTMLCanvasElement, count: number): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#06080c";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);

  const text = String(count).padStart(6, "0");
  ctx.fillStyle = "#f59e0b";
  ctx.font = "bold 56px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text.split("").join(" "), canvas.width / 2, canvas.height / 2 + 2);
}

function getCameraZForViewport(w: number, h: number): number {
  const aspect = w / Math.max(h, 1);
  if (aspect >= 1.1) return 11.5;
  // Pull camera back on portrait mobile viewports so all 6 columns fit inside 360px+ width
  return Math.min(18.5, Math.max(12.2, 7.6 / Math.max(aspect, 0.42)));
}

export function Keyboard3DScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const { activeSkill, setActiveSkill, pressCount, incrementPress, reduceMotion } =
    usePortfolioUI();

  const stateRef = useRef({
    setActiveSkill,
    incrementPress,
    reduceMotion,
    activeName: activeSkill?.name ?? null,
    pressCount,
  });

  stateRef.current = {
    setActiveSkill,
    incrementPress,
    reduceMotion,
    activeName: activeSkill?.name ?? null,
    pressCount,
  };

  const displayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const displayTexRef = useRef<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    if (displayCanvasRef.current && displayTexRef.current) {
      drawSevenSegment(displayCanvasRef.current, pressCount);
      displayTexRef.current.needsUpdate = true;
    }
  }, [pressCount]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const w = window.innerWidth;
    const h = window.innerHeight;
    const baseCamZ = { value: getCameraZForViewport(w, h) };

    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    camera.position.set(0, 1.4, baseCamZ.value);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(5, 9, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xf59e0b, 3.2, 22);
    rimLight.position.set(-5, 3, 4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.7);
    fillLight.position.set(-6, -2, 5);
    scene.add(fillLight);

    const kbGroup = new THREE.Group();
    scene.add(kbGroup);

    const isMobile = w < 1024;
    const baseScale = isMobile ? 0.76 : 0.94;
    kbGroup.scale.setScalar(baseScale);
    kbGroup.position.set(isMobile ? 0 : 2.15, isMobile ? -0.95 : -0.1, 0);
    kbGroup.rotation.set(0.68, isMobile ? -0.16 : -0.34, isMobile ? 0.08 : 0.16);

    const chassisGeo = new THREE.BoxGeometry(6.3, 0.56, 4.35);
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x11141c,
      roughness: 0.42,
      metalness: 0.35,
    });
    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    chassis.position.y = -0.18;
    chassis.receiveShadow = true;
    chassis.castShadow = true;
    kbGroup.add(chassis);

    const plateGeo = new THREE.BoxGeometry(5.85, 0.12, 3.9);
    const plateMat = new THREE.MeshStandardMaterial({
      color: 0x07090e,
      roughness: 0.7,
      metalness: 0.2,
    });
    const plate = new THREE.Mesh(plateGeo, plateMat);
    plate.position.y = 0.08;
    kbGroup.add(plate);

    const dispCanvas = document.createElement("canvas");
    dispCanvas.width = 512;
    dispCanvas.height = 110;
    drawSevenSegment(dispCanvas, stateRef.current.pressCount);
    displayCanvasRef.current = dispCanvas;

    const dispTex = new THREE.CanvasTexture(dispCanvas);
    dispTex.colorSpace = THREE.SRGBColorSpace;
    displayTexRef.current = dispTex;

    const dispMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.1, 0.34),
      new THREE.MeshBasicMaterial({ map: dispTex }),
    );
    dispMesh.position.set(-1.55, -0.18, 2.185);
    kbGroup.add(dispMesh);

    const keyMeshes: {
      mesh: THREE.Mesh;
      item: ToolkitItem;
      baseY: number;
      targetY: number;
      floatPhase: number;
      idx: number;
    }[] = [];

    const cols = 6;
    const rows = 4;
    const spacingX = 0.94;
    const spacingZ = 0.94;
    const offsetX = -((cols - 1) * spacingX) / 2;
    const offsetZ = -((rows - 1) * spacingZ) / 2;

    KEY_ITEMS.forEach((item, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);

      const capGeo = new THREE.CylinderGeometry(0.37, 0.45, 0.42, 4, 1);
      capGeo.rotateY(Math.PI / 4);
      capGeo.computeVertexNormals();

      const sideMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(item.color).multiplyScalar(0.84),
        roughness: 0.35,
        metalness: 0.12,
      });
      const topMat = new THREE.MeshStandardMaterial({
        map: createKeycapTexture(item),
        roughness: 0.28,
        metalness: 0.08,
      });

      const capMesh = new THREE.Mesh(capGeo, sideMat);
      capMesh.castShadow = true;
      capMesh.receiveShadow = true;

      const labelPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), topMat);
      labelPlane.rotation.x = -Math.PI / 2;
      labelPlane.position.y = 0.215;
      capMesh.add(labelPlane);

      const x = offsetX + col * spacingX;
      const z = offsetZ + row * spacingZ;
      const baseY = 0.31;
      capMesh.position.set(x, baseY, z);
      capMesh.userData = { index: idx };
      kbGroup.add(capMesh);

      keyMeshes.push({
        mesh: capMesh,
        item,
        baseY,
        targetY: baseY,
        floatPhase: idx * 0.55,
        idx,
      });
    });

    const scrollState = { levitate: 0 };
    const pointerParallax = { x: 0, y: 0 };
    let hoveredIdx: number | null = null;

    // Scroll choreography with crisp mobile visibility fade over text-heavy sections
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#portfolio-scroll-root",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.1,
      },
    });

    if (isMobile) {
      // Mobile: Hero -> subtle fade over About -> center stage in Toolkit -> subtle fade over Experience/Projects/Beyond/Academics -> Contact bottom stage
      tl.to(container, { opacity: 0.14, duration: 0.45 })
        .to(kbGroup.position, { x: 0, y: -0.25, z: -0.5, duration: 0.55 }, "<")
        .to(container, { opacity: 0.96, duration: 0.35 })
        .to(kbGroup.position, { x: 0, y: -0.35, z: 0.1, duration: 0.65 }, "<")
        .to(kbGroup.rotation, { x: 0.72, y: -0.1, z: 0.04, duration: 0.65 }, "<")
        .to(container, { opacity: 0.12, duration: 0.4 })
        .to(kbGroup.position, { x: 0, y: 0.1, z: -1.8, duration: 1.5 }, "<")
        .to(container, { opacity: 0.95, duration: 0.45 })
        .to(kbGroup.position, { x: 0, y: -1.35, z: 0.1, duration: 0.8 }, "<")
        .to(kbGroup.rotation, { x: 0.64, y: -0.16, z: 0.08, duration: 0.8 }, "<")
        .to(scrollState, { levitate: 1, duration: 0.9 }, "<");
    } else {
      tl.to(kbGroup.position, {
        x: 1.3,
        y: -0.15,
        z: 0.4,
        duration: 1,
      })
        .to(
          kbGroup.rotation,
          {
            x: 0.72,
            y: -0.22,
            z: 0.1,
            duration: 1,
          },
          "<",
        )
        .to(kbGroup.position, {
          x: 0,
          y: -0.35,
          z: -1.6,
          duration: 1,
        })
        .to(
          kbGroup.rotation,
          {
            x: 0.85,
            y: 0.08,
            z: -0.05,
            duration: 1,
          },
          "<",
        )
        .to(kbGroup.position, {
          x: -1.8,
          y: 0.1,
          z: -2.2,
          duration: 1.3,
        })
        .to(
          kbGroup.rotation,
          {
            x: 0.62,
            y: 0.32,
            z: -0.14,
            duration: 1.3,
          },
          "<",
        )
        .to(kbGroup.position, {
          x: 2.15,
          y: -0.2,
          z: 0.2,
          duration: 1.2,
        })
        .to(
          kbGroup.rotation,
          {
            x: 0.66,
            y: -0.36,
            z: 0.18,
            duration: 1.2,
          },
          "<",
        )
        .to(
          scrollState,
          {
            levitate: 1,
            duration: 1,
          },
          "<",
        );
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const isInteractiveDOMTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof HTMLElement)) return false;
      return Boolean(
        target.closest("a, button, input, textarea, select, [role='tab'], [role='dialog']"),
      );
    };

    const raycastKeycap = (clientX: number, clientY: number) => {
      pointer.x = (clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(
        keyMeshes.map((k) => k.mesh),
        true,
      );
      if (hits.length === 0) return null;
      let obj: THREE.Object3D | null = hits[0].object;
      while (obj && obj.userData.index === undefined) {
        obj = obj.parent;
      }
      if (obj && typeof obj.userData.index === "number") {
        return keyMeshes[obj.userData.index];
      }
      return null;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerParallax.x = (e.clientX / window.innerWidth - 0.5) * 0.14;
      pointerParallax.y = (e.clientY / window.innerHeight - 0.5) * 0.1;

      if (isInteractiveDOMTarget(e.target)) {
        hoveredIdx = null;
        return;
      }

      const hit = raycastKeycap(e.clientX, e.clientY);
      if (hit) {
        if (hoveredIdx !== hit.idx) {
          hoveredIdx = hit.idx;
          stateRef.current.setActiveSkill(hit.item);
          stateRef.current.incrementPress(hit.idx % 7);
        }
      } else {
        hoveredIdx = null;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isInteractiveDOMTarget(e.target)) return;
      const hit = raycastKeycap(e.clientX, e.clientY);
      if (hit) {
        hoveredIdx = hit.idx;
        hit.mesh.position.y = hit.baseY - 0.16;
        stateRef.current.setActiveSkill(hit.item);
        stateRef.current.incrementPress(hit.idx % 7);
        if (e.pointerType !== "mouse") {
          window.setTimeout(() => {
            if (hoveredIdx === hit.idx) hoveredIdx = null;
          }, 260);
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toUpperCase();
      const found = keyMeshes.find((k) => k.item.keyHint === key);
      if (found) {
        hoveredIdx = found.idx;
        found.mesh.position.y = found.baseY - 0.16;
        stateRef.current.setActiveSkill(found.item);
        stateRef.current.incrementPress(found.idx % 7);
        window.setTimeout(() => {
          if (hoveredIdx === found.idx) hoveredIdx = null;
        }, 240);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    const onResize = () => {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      baseCamZ.value = getCameraZForViewport(nw, nh);
      camera.aspect = nw / Math.max(nh, 1);
      camera.position.z = baseCamZ.value;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const rm = stateRef.current.reduceMotion;

      if (!rm) {
        camera.position.x += (pointerParallax.x - camera.position.x) * 0.06;
        camera.position.y += (1.4 - pointerParallax.y - camera.position.y) * 0.06;
        camera.position.z += (baseCamZ.value - camera.position.z) * 0.08;
        camera.lookAt(0, 0, 0);
      }

      keyMeshes.forEach((k) => {
        const isActive = hoveredIdx === k.idx || stateRef.current.activeName === k.item.name;
        const levitateLift =
          !rm && scrollState.levitate > 0.1 && k.idx % 3 === 0
            ? scrollState.levitate * (0.28 + Math.sin(elapsed * 2.1 + k.floatPhase) * 0.14)
            : 0;

        k.targetY = k.baseY + levitateLift - (isActive ? 0.12 : 0);
        k.mesh.position.y += (k.targetY - k.mesh.position.y) * 0.22;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 opacity-95"
    />
  );
}
