'use client';

import { useRef, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  RoundedBox,
} from '@react-three/drei';
import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/*  Pieces                                                             */
/* ------------------------------------------------------------------ */

// Main object: a liquid-glass torus knot that refracts the scene behind it
function GlassKnot({ lite }: { lite: boolean }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.12;
    ref.current.rotation.y += delta * 0.18;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={ref} scale={1.05}>
        <torusKnotGeometry args={[1, 0.34, lite ? 128 : 220, lite ? 24 : 36]} />
        {lite ? (
          <meshPhysicalMaterial
            color="#e0fbff"
            transmission={1}
            thickness={0.8}
            roughness={0.08}
            ior={1.35}
            iridescence={0.6}
            clearcoat={1}
          />
        ) : (
          <MeshTransmissionMaterial
            samples={6}
            resolution={512}
            thickness={0.9}
            roughness={0.05}
            transmission={1}
            ior={1.3}
            chromaticAberration={0.06}
            anisotropicBlur={0.2}
            distortion={0.25}
            distortionScale={0.4}
            temporalDistortion={0.12}
            iridescence={0.7}
            iridescenceIOR={1.2}
            clearcoat={1}
            backside
            backsideThickness={0.3}
            color="#eafcff"
          />
        )}
      </mesh>
    </Float>
  );
}

// Small satellites that orbit around the knot and give the glass something to refract
function Satellites() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.15;
  });

  return (
    <group ref={group}>
      <Float speed={2} floatIntensity={2}>
        <mesh position={[2.4, 0.9, -0.6]}>
          <icosahedronGeometry args={[0.36, 0]} />
          <meshStandardMaterial color="#2dd4bf" roughness={0.25} metalness={0.4} flatShading />
        </mesh>
      </Float>
      <Float speed={1.6} floatIntensity={1.6}>
        <mesh position={[-2.3, -0.8, -0.4]}>
          <sphereGeometry args={[0.3, 48, 48]} />
          <meshStandardMaterial color="#818cf8" roughness={0.15} metalness={0.6} />
        </mesh>
      </Float>
      <Float speed={2.4} floatIntensity={1.4}>
        <RoundedBox args={[0.5, 0.5, 0.5]} radius={0.12} position={[-1.6, 1.7, -1.2]}>
          <meshStandardMaterial color="#38bdf8" roughness={0.2} metalness={0.3} />
        </RoundedBox>
      </Float>
      <Float speed={1.8} floatIntensity={1.8}>
        <mesh position={[1.7, -1.6, -1]}>
          <torusGeometry args={[0.28, 0.1, 24, 64]} />
          <meshStandardMaterial color="#f472b6" roughness={0.3} metalness={0.5} />
        </mesh>
      </Float>
    </group>
  );
}

// Tilts the whole scene toward the pointer with an eased follow
function PointerRig({ children }: { children: ReactNode }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, x * 0.35, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -y * 0.25, 3, delta);
  });

  return <group ref={group}>{children}</group>;
}

// Moves the object to the side on wide screens so it sits next to the hero text
function ResponsiveStage({ children }: { children: ReactNode }) {
  const { viewport } = useThree();
  const wide = viewport.aspect > 1.1;
  // Wide: float above the terminal on the right. Narrow: small, near the top, out of the text's way.
  const position: [number, number, number] = wide
    ? [viewport.width * 0.22, viewport.height * 0.12, 0]
    : [viewport.width * 0.22, viewport.height * 0.3, -1];
  return (
    <group position={position} scale={wide ? 1 : 0.55}>
      {children}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Canvas                                                             */
/* ------------------------------------------------------------------ */

interface HeroSceneProps {
  /** Pause rendering (e.g. when the hero is off screen) */
  paused?: boolean;
  /** Lighter materials for small or low-power devices */
  lite?: boolean;
}

export default function HeroScene({ paused = false, lite = false }: HeroSceneProps) {
  return (
    <Canvas
      frameloop={paused ? 'never' : 'always'}
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 6.5], fov: 42 }}
      gl={{ antialias: !lite, alpha: true, powerPreference: 'high-performance' }}
      // The canvas ignores pointer events so the hero stays clickable; listen on the page instead
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
      aria-hidden="true"
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 4]} intensity={1.6} />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#2dd4bf" />

      <ResponsiveStage>
        <PointerRig>
          <GlassKnot lite={lite} />
          <Satellites />
        </PointerRig>
      </ResponsiveStage>

      {/* Local studio lighting: no HDR download needed */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, -6]} scale={[12, 2, 1]} />
        <Lightformer form="rect" intensity={2} color="#2dd4bf" position={[-6, 0, -2]} rotation={[0, Math.PI / 2, 0]} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={2} color="#818cf8" position={[6, 0, -2]} rotation={[0, -Math.PI / 2, 0]} scale={[8, 3, 1]} />
        <Lightformer form="ring" intensity={2.5} position={[0, 0, 6]} scale={3} />
      </Environment>
    </Canvas>
  );
}
