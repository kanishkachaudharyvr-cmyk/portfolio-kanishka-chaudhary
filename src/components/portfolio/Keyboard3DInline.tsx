import { useEffect, useRef } from "react";
import * as THREE from "three";
import { usePortfolioUI } from "@/context/PortfolioUIContext";
import { addStudioLights, buildKeyboardRig, drawSevenSegment } from "@/lib/keyboard-mesh";

interface Keyboard3DInlineProps {
  variant?: "hero" | "showcase" | "levitate";
  className?: string;
}

/**
 * Mobile/tablet inline Three.js keyboard stage so the 3D keyboard sits cleanly
 * inside its dedicated container without overlapping text or cards.
 */
export function Keyboard3DInline({ variant = "hero", className = "" }: Keyboard3DInlineProps) {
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

  const dispCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const dispTexRef = useRef<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    if (dispCanvasRef.current && dispTexRef.current) {
      drawSevenSegment(dispCanvasRef.current, pressCount);
      dispTexRef.current.needsUpdate = true;
    }
  }, [pressCount]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Only mount inline WebGL canvas when mobile/tablet stage is visible (< 1024px)
    if (window.innerWidth >= 1024) return;

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 220);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 11.4);
    camera.lookAt(0, -0.1, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    addStudioLights(scene);

    const { kbGroup, keyMeshes, dispCanvas, dispTex } = buildKeyboardRig(
      stateRef.current.pressCount,
    );
    dispCanvasRef.current = dispCanvas;
    dispTexRef.current = dispTex;

    kbGroup.scale.setScalar(0.82);
    kbGroup.position.set(0, -0.1, 0);
    kbGroup.rotation.set(
      variant === "showcase" ? 0.68 : 0.62,
      variant === "levitate" ? -0.2 : -0.16,
      variant === "levitate" ? 0.1 : 0.08,
    );
    scene.add(kbGroup);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let tappedIdx: number | null = null;

    const onPointerDown = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(
        keyMeshes.map((k) => k.mesh),
        true,
      );
      if (hits.length === 0) return;

      let obj: THREE.Object3D | null = hits[0].object;
      while (obj && obj.userData.index === undefined) {
        obj = obj.parent;
      }
      if (obj && typeof obj.userData.index === "number") {
        const hit = keyMeshes[obj.userData.index];
        tappedIdx = hit.idx;
        hit.mesh.position.y = hit.baseY - 0.16;
        stateRef.current.setActiveSkill(hit.item);
        stateRef.current.incrementPress(hit.idx % 7);
        window.setTimeout(() => {
          if (tappedIdx === hit.idx) tappedIdx = null;
        }, 260);
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);

    const onResize = () => {
      if (!container) return;
      const nw = Math.max(container.clientWidth, 280);
      const nh = Math.max(container.clientHeight, 210);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    let isVisible = true;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      const rm = stateRef.current.reduceMotion;

      keyMeshes.forEach((k) => {
        const isActive = tappedIdx === k.idx || stateRef.current.activeName === k.item.name;
        const levitateLift =
          !rm && variant === "levitate" && k.idx % 3 === 0
            ? 0.25 + Math.sin(elapsed * 2.1 + k.floatPhase) * 0.12
            : 0;
        k.targetY = k.baseY + levitateLift - (isActive ? 0.12 : 0);
        k.mesh.position.y += (k.targetY - k.mesh.position.y) * 0.22;
      });

      renderer.render(scene, camera);
    };

    const animate = () => {
      if (!isVisible) return;
      rafId = window.requestAnimationFrame(animate);
      renderFrame();
    };

    const io = new IntersectionObserver(
      (entries) => {
        const nextVisible = Boolean(entries[0]?.isIntersecting);
        if (nextVisible === isVisible) return;
        isVisible = nextVisible;
        if (isVisible) {
          animate();
        } else {
          window.cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(container);

    renderFrame();
    animate();

    return () => {
      io.disconnect();
      window.cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div
      ref={mountRef}
      className={`h-[235px] w-full touch-pan-y sm:h-[280px] lg:hidden ${className}`}
    />
  );
}
