import * as THREE from "three";
import { TOOLKIT_ITEMS, type ToolkitItem } from "@/data/portfolio";

export const KEYBOARD_ITEMS: ToolkitItem[] = TOOLKIT_ITEMS.slice(0, 24);

export interface KeycapEntry {
  mesh: THREE.Mesh;
  item: ToolkitItem;
  baseY: number;
  targetY: number;
  floatPhase: number;
  idx: number;
}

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

export function drawSevenSegment(canvas: HTMLCanvasElement, count: number): void {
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

export function addStudioLights(scene: THREE.Scene): void {
  scene.add(new THREE.AmbientLight(0xffffff, 1.15));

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
}

export function buildKeyboardRig(initialCount: number) {
  const kbGroup = new THREE.Group();

  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(6.3, 0.56, 4.35),
    new THREE.MeshStandardMaterial({
      color: 0x11141c,
      roughness: 0.42,
      metalness: 0.35,
    }),
  );
  chassis.position.y = -0.18;
  chassis.receiveShadow = true;
  chassis.castShadow = true;
  kbGroup.add(chassis);

  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(5.85, 0.12, 3.9),
    new THREE.MeshStandardMaterial({
      color: 0x07090e,
      roughness: 0.7,
      metalness: 0.2,
    }),
  );
  plate.position.y = 0.08;
  kbGroup.add(plate);

  const dispCanvas = document.createElement("canvas");
  dispCanvas.width = 512;
  dispCanvas.height = 110;
  drawSevenSegment(dispCanvas, initialCount);

  const dispTex = new THREE.CanvasTexture(dispCanvas);
  dispTex.colorSpace = THREE.SRGBColorSpace;

  const dispMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 0.34),
    new THREE.MeshBasicMaterial({ map: dispTex }),
  );
  dispMesh.position.set(-1.55, -0.18, 2.185);
  kbGroup.add(dispMesh);

  const keyMeshes: KeycapEntry[] = [];
  const cols = 6;
  const rows = 4;
  const spacingX = 0.94;
  const spacingZ = 0.94;
  const offsetX = -((cols - 1) * spacingX) / 2;
  const offsetZ = -((rows - 1) * spacingZ) / 2;

  KEYBOARD_ITEMS.forEach((item, idx) => {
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

  return { kbGroup, keyMeshes, dispCanvas, dispTex };
}
