import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePortfolioUI } from "@/context/PortfolioUIContext";
import { addStudioLights, buildKeyboardRig, drawSevenSegment } from "@/lib/keyboard-mesh";

gsap.registerPlugin(ScrollTrigger);

/**
 * Desktop-only persistent Three.js WebGL keyboard choreographed across sections
 * via GSAP ScrollTrigger (matches nareshkhatri.dev). On < 1024px viewports,
 * Keyboard3DInline renders cleanly inside dedicated section stages.
 */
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

    // Desktop only — mobile uses Keyboard3DInline inside dedicated stage slots
    if (window.innerWidth < 1024) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      36,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.set(0, 1.4, 11.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    addStudioLights(scene);

    const { kbGroup, keyMeshes, dispCanvas, dispTex } = buildKeyboardRig(
      stateRef.current.pressCount,
    );
    displayCanvasRef.current = dispCanvas;
    displayTexRef.current = dispTex;

    kbGroup.scale.setScalar(0.94);
    kbGroup.position.set(2.15, -0.1, 0);
    kbGroup.rotation.set(0.68, -0.34, 0.16);
    scene.add(kbGroup);

    const scrollState = { levitate: 0 };
    const pointerParallax = { x: 0, y: 0 };
    let hoveredIdx: number | null = null;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#portfolio-scroll-root",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.1,
      },
    });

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
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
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
      className="pointer-events-none fixed inset-0 z-10 hidden opacity-95 lg:block"
    />
  );
}
