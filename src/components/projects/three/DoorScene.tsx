import { ContactShadows } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo } from "react";
import * as THREE from "three";
import { projects } from "../../../data/projects";
import { Door } from "./Door";
import { createPlasterTexture } from "./textures";

interface DoorSceneProps {
  hoveredSlug: string | null;
  onHover: (slug: string | null) => void;
  onOpen: (slug: string) => void;
}

const DOOR_POSITIONS = [-3.33, -1.11, 1.11, 3.33];

function CameraRig() {
  const { camera, size } = useThree();
  const target = useMemo(() => new THREE.Vector3(0, 1.54, 0), []);

  useFrame((state, delta) => {
    const aspect = Math.max(size.width, 1) / Math.max(size.height, 1);
    const verticalFov = THREE.MathUtils.degToRad(32);
    const horizontalFov = 2 * Math.atan(Math.tan(verticalFov / 2) * aspect);
    const requiredHalfWidth = 4.55;
    const depth = requiredHalfWidth / Math.tan(horizontalFov / 2);

    const driftX = state.pointer.x * 0.2;
    const driftY = state.pointer.y * 0.12;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, driftX, 2.2, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 1.82 + driftY, 2.2, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, depth, 3.5, delta);
    camera.lookAt(target);
  });

  return null;
}

function Room() {
  const plaster = useMemo(() => createPlasterTexture(), []);

  useEffect(() => {
    return () => {
      plaster.dispose();
    };
  }, [plaster]);

  return (
    <>
      <color attach="background" args={["#0c0a09"]} />
      <fog attach="fog" args={["#0c0a09", 12, 24]} />

      <mesh position={[0, 2.2, -0.22]} receiveShadow>
        <boxGeometry args={[13.4, 4.4, 0.18]} />
        <meshStandardMaterial map={plaster} roughness={0.94} metalness={0.02} />
      </mesh>

      <mesh position={[0, 0.08, -0.08]}>
        <boxGeometry args={[13.4, 0.16, 0.08]} />
        <meshStandardMaterial color="#2a1d13" roughness={0.58} metalness={0.08} />
      </mesh>
      <mesh position={[0, 4.04, -0.08]}>
        <boxGeometry args={[13.4, 0.08, 0.08]} />
        <meshStandardMaterial color="#2a1d13" roughness={0.6} metalness={0.06} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 1.4]} receiveShadow>
        <planeGeometry args={[18, 7]} />
        <meshStandardMaterial color="#14100c" roughness={0.42} metalness={0.22} />
      </mesh>

      <ContactShadows
        position={[0, 0.006, 0.4]}
        opacity={0.62}
        scale={16}
        blur={2.6}
        far={4}
        resolution={512}
        frames={1}
        color="#000000"
      />

      <ambientLight intensity={0.22} color="#f6dcc0" />
      <hemisphereLight args={["#4a3422", "#070605", 0.52]} />
      <directionalLight
        castShadow
        position={[5, 6.4, 6.2]}
        intensity={1.35}
        color="#ffd9b0"
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={6}
        shadow-camera-bottom={-2}
        shadow-camera-near={0.5}
        shadow-camera-far={24}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-6, 3.2, 5]} intensity={0.3} color="#8fa6b8" />
      <pointLight position={[0, 2.6, 4.8]} intensity={1.5} distance={16} decay={2} color="#ffd6a5" />
    </>
  );
}

export default function DoorScene({ hoveredSlug, onHover, onOpen }: DoorSceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.65]}
      camera={{ position: [0, 1.82, 11], fov: 32, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
      }}
    >
      <Suspense fallback={null}>
        <CameraRig />
        <Room />
        {projects.map((project, index) => (
          <Door
            key={project.slug}
            project={project}
            x={DOOR_POSITIONS[index]}
            hovered={hoveredSlug === project.slug}
            onHover={onHover}
            onOpen={onOpen}
          />
        ))}
      </Suspense>
    </Canvas>
  );
}
