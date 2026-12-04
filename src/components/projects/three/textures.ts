import * as THREE from "three";
import type { Project } from "../../../data/projects";

function buildCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

export function createWoodTexture(base: string, light: string) {
  const canvas = buildCanvas(512, 1024);
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);

  const dark = new THREE.Color(base).multiplyScalar(0.55);
  const lightColor = new THREE.Color(light);
  const baseColor = new THREE.Color(base);

  const gradient = context.createLinearGradient(0, 0, 0, 1024);
  gradient.addColorStop(0, `#${lightColor.getHexString()}`);
  gradient.addColorStop(0.48, `#${baseColor.getHexString()}`);
  gradient.addColorStop(1, `#${dark.getHexString()}`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 512, 1024);

  let seed = 7331;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  const glow = context.createRadialGradient(180, 180, 20, 180, 180, 460);
  glow.addColorStop(0, "rgba(255, 214, 160, 0.09)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, 512, 1024);

  for (let index = 0; index < 280; index += 1) {
    const x = random() * 512;
    const wobble = 2 + random() * 9;
    const phase = random() * Math.PI * 2;
    context.beginPath();
    context.moveTo(x, -20);
    for (let y = -20; y <= 1044; y += 14) {
      const offset = Math.sin(y * 0.012 + phase) * wobble + (random() - 0.5) * 2.2;
      context.lineTo(x + offset, y);
    }
    const lightGrain = random() > 0.55;
    context.strokeStyle = lightGrain
      ? `rgba(255, 226, 184, ${0.015 + random() * 0.05})`
      : `rgba(20, 11, 6, ${0.03 + random() * 0.09})`;
    context.lineWidth = 0.4 + random() * 1.5;
    context.stroke();
  }

  for (let index = 0; index < 5; index += 1) {
    const x = 60 + random() * 392;
    const y = 120 + random() * 780;
    context.beginPath();
    context.ellipse(x, y, 5 + random() * 12, 22 + random() * 34, 0, 0, Math.PI * 2);
    context.strokeStyle = "rgba(24, 13, 7, 0.12)";
    context.lineWidth = 1.2;
    context.stroke();
    context.beginPath();
    context.ellipse(x, y, 2 + random() * 5, 9 + random() * 16, 0, 0, Math.PI * 2);
    context.fillStyle = "rgba(22, 12, 6, 0.16)";
    context.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}

export function createPlaqueTexture(project: Project) {
  const canvas = buildCanvas(1024, 256);
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);

  context.fillStyle = "#17110c";
  context.fillRect(0, 0, 1024, 256);

  const sheen = context.createLinearGradient(0, 0, 1024, 256);
  sheen.addColorStop(0, "rgba(201, 164, 107, 0.13)");
  sheen.addColorStop(0.45, "rgba(201, 164, 107, 0.02)");
  sheen.addColorStop(1, "rgba(201, 164, 107, 0.09)");
  context.fillStyle = sheen;
  context.fillRect(0, 0, 1024, 256);

  context.strokeStyle = "rgba(201, 164, 107, 0.5)";
  context.lineWidth = 3;
  context.strokeRect(18, 18, 988, 220);

  context.fillStyle = "#b07d52";
  context.font = "600 34px Manrope, sans-serif";
  context.fillText(project.number, 58, 118);

  context.fillStyle = "rgba(240, 231, 217, 0.92)";
  context.font = "400 78px 'Instrument Serif', Georgia, serif";
  context.fillText(project.name, 148, 120);

  context.fillStyle = "rgba(163, 148, 127, 0.95)";
  context.font = "600 24px Manrope, sans-serif";
  const category = project.category.toUpperCase().split("").join("\u200a");
  context.fillText(category, 150, 178);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export function createInteriorTexture(glow: string) {
  const canvas = buildCanvas(256, 512);
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);

  const gradient = context.createLinearGradient(0, 0, 0, 512);
  gradient.addColorStop(0, "#070504");
  gradient.addColorStop(0.55, "#0b0705");
  gradient.addColorStop(1, glow);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 512);

  const radial = context.createRadialGradient(128, 400, 10, 128, 400, 200);
  radial.addColorStop(0, "rgba(255, 214, 160, 0.38)");
  radial.addColorStop(1, "rgba(255, 180, 110, 0)");
  context.fillStyle = radial;
  context.fillRect(0, 0, 256, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createPlasterTexture() {
  const canvas = buildCanvas(512, 512);
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);

  context.fillStyle = "#17120e";
  context.fillRect(0, 0, 512, 512);

  let seed = 2027;
  const random = () => {
    seed = (seed * 48271) % 2147483647;
    return seed / 2147483647;
  };

  for (let index = 0; index < 4200; index += 1) {
    const x = random() * 512;
    const y = random() * 512;
    const radius = random() * 1.8;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fillStyle =
      random() > 0.5 ? "rgba(255, 228, 192, 0.022)" : "rgba(0, 0, 0, 0.035)";
    context.fill();
  }

  for (let index = 0; index < 18; index += 1) {
    const x = random() * 512;
    const y = random() * 512;
    const radius = 40 + random() * 120;
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, "rgba(84, 58, 38, 0.05)");
    gradient.addColorStop(1, "rgba(84, 58, 38, 0)");
    context.fillStyle = gradient;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 1.5);
  texture.needsUpdate = true;
  return texture;
}

export function createFloorGlowTexture(glow: string) {
  const canvas = buildCanvas(512, 512);
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);

  const gradient = context.createRadialGradient(256, 256, 8, 256, 256, 250);
  gradient.addColorStop(0, glow);
  gradient.addColorStop(0.45, `${glow}66`);
  gradient.addColorStop(1, `${glow}00`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 512, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
