import { useCursor } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { Project } from "../../../data/projects";
import {
  createFloorGlowTexture,
  createInteriorTexture,
  createPlaqueTexture,
  createWoodTexture,
} from "./textures";

const W = 1.3;
const H = 2.7;
const D = 0.085;

interface DoorProps {
  project: Project;
  x: number;
  hovered: boolean;
  onHover: (slug: string | null) => void;
  onOpen: (slug: string) => void;
}

function usePlaqueTexture(project: Project) {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    let active = true;
    const build = () => {
      if (active) setTexture(createPlaqueTexture(project));
    };
    if (document.fonts?.status === "loaded") {
      build();
    } else {
      document.fonts?.ready.then(build).catch(build);
    }
    return () => {
      active = false;
    };
  }, [project]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  return texture;
}

function TrimFrame({
  width,
  height,
  color,
  z,
}: {
  width: number;
  height: number;
  color: string;
  z: number;
}) {
  const thickness = 0.026;
  const depth = 0.016;
  return (
    <group position={[0, 0, z]}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width, thickness, depth]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
      <mesh position={[0, -height / 2, 0]}>
        <boxGeometry args={[width, thickness, depth]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
      <mesh position={[-width / 2, 0, 0]}>
        <boxGeometry args={[thickness, height, depth]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
      <mesh position={[width / 2, 0, 0]}>
        <boxGeometry args={[thickness, height, depth]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
    </group>
  );
}

function PanelledFace({ accent }: { accent: string }) {
  return (
    <group position={[0, 0, D / 2]}>
      {[0.57, -0.57].map((y) => (
        <group key={y} position={[0, y, 0]}>
          <mesh position={[0, 0, 0.006]}>
            <boxGeometry args={[W * 0.62, H * 0.33, 0.014]} />
            <meshStandardMaterial color="#3a2718" roughness={0.56} />
          </mesh>
          <TrimFrame width={W * 0.64} height={H * 0.35} color={accent} z={0.02} />
        </group>
      ))}
      <mesh position={[0, 0.02, 0.01]}>
        <boxGeometry args={[0.03, H * 0.82, 0.012]} />
        <meshStandardMaterial color="#2b1c12" roughness={0.58} />
      </mesh>
    </group>
  );
}

function SlattedFace({ accent }: { accent: string }) {
  return (
    <group position={[0, 0, D / 2]}>
      {Array.from({ length: 13 }).map((_, index) => {
        const y = -0.95 + index * 0.158;
        return (
          <mesh key={index} position={[0, y, 0.012]} castShadow>
            <boxGeometry args={[W * 0.8, 0.07, 0.028]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? accent : "#2a1b11"}
              roughness={0.48}
              metalness={0.02}
            />
          </mesh>
        );
      })}
      <TrimFrame width={W * 0.84} height={H * 0.78} color="#291a10" z={0.005} />
    </group>
  );
}

function FlutedFace({ accent }: { accent: string }) {
  const count = 9;
  const spread = W * 0.62;
  return (
    <group position={[0, 0, D / 2]}>
      {Array.from({ length: count }).map((_, index) => {
        const x = -spread / 2 + (spread / (count - 1)) * index;
        return (
          <mesh key={index} position={[x, 0, 0.018]} castShadow>
            <boxGeometry args={[0.075, H * 0.78, 0.032]} />
            <meshStandardMaterial color={accent} roughness={0.42} metalness={0.03} />
          </mesh>
        );
      })}
      <TrimFrame width={W * 0.78} height={H * 0.84} color="#201812" z={0.002} />
    </group>
  );
}

function InlayFace({ accent }: { accent: string }) {
  return (
    <group position={[0, 0, D / 2]}>
      <mesh position={[0, 0, 0.008]}>
        <boxGeometry args={[W * 0.6, H * 0.7, 0.018]} />
        <meshStandardMaterial color="#ded0b8" roughness={0.62} metalness={0.02} />
      </mesh>
      <TrimFrame width={W * 0.63} height={H * 0.73} color={accent} z={0.024} />
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[0.012, H * 0.7, 0.006]} />
        <meshStandardMaterial color={accent} roughness={0.35} metalness={0.55} />
      </mesh>
    </group>
  );
}

function DoorHandle({
  pattern,
  accent,
  materialRef,
}: {
  pattern: Project["door"]["pattern"];
  accent: string;
  materialRef: React.RefObject<THREE.MeshStandardMaterial | null>;
}) {
  const x = W - 0.17;
  const y = 1.24;
  const z = D / 2;

  if (pattern === "slatted") {
    return (
      <group position={[x, y, z]}>
        <mesh position={[0, 0, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.075, 0.028, 28]} />
          <meshStandardMaterial color="#2b1c12" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.065]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.026, 0.033, 0.085, 24]} />
          <meshStandardMaterial
            ref={materialRef}
            color={accent}
            metalness={0.9}
            roughness={0.26}
            emissive={accent}
            emissiveIntensity={0.04}
          />
        </mesh>
      </group>
    );
  }

  if (pattern === "fluted") {
    return (
      <group position={[W - 0.26, 1.26, z]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.017, 0.017, 0.34, 20]} />
          <meshStandardMaterial
            ref={materialRef}
            color={accent}
            metalness={0.92}
            roughness={0.24}
            emissive={accent}
            emissiveIntensity={0.04}
          />
        </mesh>
        <mesh position={[-0.12, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.06, 14]} />
          <meshStandardMaterial color={accent} metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[0.12, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.06, 14]} />
          <meshStandardMaterial color={accent} metalness={0.85} roughness={0.3} />
        </mesh>
      </group>
    );
  }

  const length = pattern === "inlay" ? 0.56 : 0.46;

  return (
    <group position={[x, y, z]}>
      <mesh position={[0, 0, 0.06]} castShadow>
        <cylinderGeometry args={[0.017, 0.017, length, 20]} />
        <meshStandardMaterial
          ref={materialRef}
          color={accent}
          metalness={0.92}
          roughness={0.24}
          emissive={accent}
          emissiveIntensity={0.04}
        />
      </mesh>
      <mesh position={[0, length / 2 - 0.02, 0.032]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.06, 14]} />
        <meshStandardMaterial color={accent} metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[0, -length / 2 + 0.02, 0.032]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.06, 14]} />
        <meshStandardMaterial color={accent} metalness={0.85} roughness={0.3} />
      </mesh>
    </group>
  );
}

export function Door({ project, x, hovered, onHover, onOpen }: DoorProps) {
  const pivot = useRef<THREE.Group>(null);
  const openTween = useRef<gsap.core.Tween | null>(null);
  const handleMaterial = useRef<THREE.MeshStandardMaterial>(null);
  const doorMaterial = useRef<THREE.MeshPhysicalMaterial>(null);
  const light = useRef<THREE.PointLight>(null);
  const [pointerOver, setPointerOver] = useState(false);
  const [opening, setOpening] = useState(false);
  const isHovered = hovered || pointerOver;

  useCursor(isHovered);

  const woodTexture = useMemo(
    () => createWoodTexture(project.door.base, project.door.light),
    [project.door.base, project.door.light],
  );
  const plaqueTexture = usePlaqueTexture(project);
  const interiorTexture = useMemo(
    () => createInteriorTexture(project.door.glow),
    [project.door.glow],
  );
  const floorGlowTexture = useMemo(
    () => createFloorGlowTexture(project.door.glow),
    [project.door.glow],
  );
  const trimColor = useMemo(
    () => `#${new THREE.Color(project.door.accent).multiplyScalar(0.62).getHexString()}`,
    [project.door.accent],
  );

  useEffect(() => {
    return () => {
      woodTexture.dispose();
      interiorTexture.dispose();
      floorGlowTexture.dispose();
    };
  }, [woodTexture, interiorTexture, floorGlowTexture]);

  useEffect(() => {
    return () => {
      openTween.current?.kill();
    };
  }, []);

  useFrame((_, delta) => {
    const handleTarget = isHovered ? 0.32 : 0.04;
    const doorTarget = isHovered ? 0.08 : 0.015;
    const lightTarget = 2.5 + (isHovered ? 0.65 : 0) + (opening ? 3.4 : 0);

    if (handleMaterial.current) {
      handleMaterial.current.emissiveIntensity = THREE.MathUtils.damp(
        handleMaterial.current.emissiveIntensity,
        handleTarget,
        6,
        delta,
      );
    }
    if (doorMaterial.current) {
      doorMaterial.current.emissiveIntensity = THREE.MathUtils.damp(
        doorMaterial.current.emissiveIntensity,
        doorTarget,
        6,
        delta,
      );
    }
    if (light.current) {
      light.current.intensity = THREE.MathUtils.damp(
        light.current.intensity,
        lightTarget,
        4,
        delta,
      );
    }
  });

  const open = () => {
    if (opening || !pivot.current) return;
    setOpening(true);
    onHover(null);
    openTween.current = gsap.to(pivot.current.rotation, {
      y: 1.92,
      duration: 1.55,
      ease: "power3.inOut",
      onComplete: () => onOpen(project.slug),
    });
  };

  const frameColor = "#24190f";

  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, 0.012, 0.62]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
        <planeGeometry args={[2.1, 1.5]} />
        <meshBasicMaterial
          map={floorGlowTexture}
          transparent
          opacity={0.34}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[0, H / 2, -0.11]} receiveShadow>
        <planeGeometry args={[W * 0.98, H * 0.98]} />
        <meshBasicMaterial map={interiorTexture} toneMapped={false} />
      </mesh>

      <mesh position={[-(W / 2 + 0.07), H / 2, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[0.1, H + 0.24, 0.22]} />
        <meshStandardMaterial color={frameColor} roughness={0.58} metalness={0.06} />
      </mesh>
      <mesh position={[W / 2 + 0.07, H / 2, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[0.1, H + 0.24, 0.22]} />
        <meshStandardMaterial color={frameColor} roughness={0.58} metalness={0.06} />
      </mesh>
      <mesh position={[0, H + 0.12, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[W + 0.24, 0.12, 0.22]} />
        <meshStandardMaterial color={frameColor} roughness={0.58} metalness={0.06} />
      </mesh>
      <mesh position={[0, 0.035, 0.06]} receiveShadow>
        <boxGeometry args={[W + 0.28, 0.07, 0.3]} />
        <meshStandardMaterial color="#2b2018" roughness={0.46} metalness={0.28} />
      </mesh>
      <mesh position={[0, H + 0.055, 0.135]}>
        <boxGeometry args={[W, 0.007, 0.008]} />
        <meshStandardMaterial color={project.door.accent} metalness={0.85} roughness={0.3} />
      </mesh>

      <group
        ref={pivot}
        position={[-W / 2, 0, 0.11]}
        onClick={open}
        onPointerEnter={(event) => {
          event.stopPropagation();
          setPointerOver(true);
          onHover(project.slug);
        }}
        onPointerLeave={(event) => {
          event.stopPropagation();
          setPointerOver(false);
          onHover(null);
        }}
      >
        <mesh position={[W / 2, H / 2 + 0.02, 0]} castShadow receiveShadow>
          <boxGeometry args={[W, H, D]} />
          <meshPhysicalMaterial
            ref={doorMaterial}
            map={woodTexture}
            bumpMap={woodTexture}
            bumpScale={0.018}
            roughness={0.5}
            metalness={0.03}
            clearcoat={0.18}
            clearcoatRoughness={0.55}
            emissive={project.door.accent}
            emissiveIntensity={0.015}
          />
        </mesh>

        {project.door.pattern === "panelled" ? (
          <group position={[W / 2, H / 2 + 0.02, 0]}>
            <PanelledFace accent={trimColor} />
          </group>
        ) : null}
        {project.door.pattern === "slatted" ? (
          <group position={[W / 2, H / 2 + 0.02, 0]}>
            <SlattedFace accent={trimColor} />
          </group>
        ) : null}
        {project.door.pattern === "fluted" ? (
          <group position={[W / 2, H / 2 + 0.02, 0]}>
            <FlutedFace accent={trimColor} />
          </group>
        ) : null}
        {project.door.pattern === "inlay" ? (
          <group position={[W / 2, H / 2 + 0.02, 0]}>
            <InlayFace accent={trimColor} />
          </group>
        ) : null}

        <DoorHandle
          pattern={project.door.pattern}
          accent={project.door.accent}
          materialRef={handleMaterial}
        />
      </group>

      <group position={[0, H + 0.36, 0.05]}>
        <mesh castShadow>
          <boxGeometry args={[1.62, 0.34, 0.04]} />
          <meshStandardMaterial color="#17110c" roughness={0.48} metalness={0.28} />
        </mesh>
        {plaqueTexture ? (
          <mesh position={[0, 0, 0.022]}>
            <planeGeometry args={[1.56, 0.3]} />
            <meshBasicMaterial map={plaqueTexture} toneMapped={false} />
          </mesh>
        ) : null}
      </group>

      <group position={[0, H + 0.82, 0.01]}>
        <mesh castShadow>
          <boxGeometry args={[0.055, 0.36, 0.055]} />
          <meshStandardMaterial color="#2a1d14" roughness={0.5} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <boxGeometry args={[0.02, 0.27, 0.014]} />
          <meshStandardMaterial
            color={project.door.glow}
            emissive={project.door.glow}
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>
        <pointLight
          ref={light}
          position={[0, 0, 0.46]}
          intensity={2.5}
          distance={2.7}
          decay={2}
          color={project.door.glow}
        />
      </group>
    </group>
  );
}
