import React, { Component, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";

/** Pure CSS architectural orbital fallback for reduced-motion or non-WebGL environments */
const FallbackOrb = () => (
  <div className="relative w-full h-full flex items-center justify-center lg:justify-end lg:pr-[12%]">
    <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[430px] lg:h-[430px] flex items-center justify-center opacity-85">
      <div className="absolute inset-0 rounded-full border border-violet-400/25 rotate-12" />
      <div className="absolute inset-6 rounded-full border border-cyan-400/35 -rotate-45" />
      <div className="absolute inset-12 rounded-full border border-white/15 rotate-45" />
      <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-violet-500/35 via-neutral-950 to-cyan-400/35 border border-white/15 shadow-[0_0_96px_rgba(34,211,238,0.22)]" />
    </div>
  </div>
);

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <FallbackOrb />;
    }
    return this.props.children;
  }
}

const getStageLayout = (viewportWidth, viewportHeight) => {
  const maxScaleByHeight = (viewportHeight * 0.8) / 4.28;
  const maxScaleByWidth = (viewportWidth * 0.86) / 4.28;

  if (viewportWidth >= 5.8) {
    return {
      x: Math.min(1.85, viewportWidth * 0.21),
      y: 0.04,
      scale: Math.min(0.95, maxScaleByHeight, viewportWidth / 7.8),
    };
  }
  if (viewportWidth >= 3.2) {
    return {
      x: viewportWidth * 0.06,
      y: 0.08,
      scale: Math.min(0.76, maxScaleByHeight, maxScaleByWidth),
    };
  }
  return {
    x: 0,
    y: 0.16,
    scale: Math.min(0.52, maxScaleByHeight, maxScaleByWidth),
  };
};

const SculptureRig = ({ pointerRef }) => {
  const viewportWidth = useThree((state) => state.viewport.width);
  const viewportHeight = useThree((state) => state.viewport.height);
  const layout = getStageLayout(viewportWidth, viewportHeight);

  const rigRef = useRef(null);
  const coreRef = useRef(null);
  const innerRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const lerpFactor = Math.min(1, dt * 3.8);
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    if (rigRef.current) {
      const targetRotY = px * 0.5;
      const targetRotX = -py * 0.32;
      rigRef.current.rotation.y += (targetRotY - rigRef.current.rotation.y) * lerpFactor;
      rigRef.current.rotation.x += (targetRotX - rigRef.current.rotation.x) * lerpFactor;

      const targetX = layout.x + px * 0.16;
      const targetY = layout.y + py * 0.1;
      rigRef.current.position.x += (targetX - rigRef.current.position.x) * lerpFactor;
      rigRef.current.position.y += (targetY - rigRef.current.position.y) * lerpFactor;

      const nextScale =
        rigRef.current.scale.x + (layout.scale - rigRef.current.scale.x) * lerpFactor;
      rigRef.current.scale.setScalar(nextScale);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.24;
      coreRef.current.rotation.x += dt * 0.11;
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.36;
      innerRef.current.rotation.z += dt * 0.16;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.18;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= dt * 0.15;
      ring2Ref.current.rotation.y += dt * 0.1;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y -= dt * 0.2;
      ring3Ref.current.rotation.z += dt * 0.08;
    }
  });

  return (
    <group ref={rigRef} position={[layout.x, layout.y, 0]} scale={layout.scale}>
      <Float speed={1.25} rotationIntensity={0.12} floatIntensity={0.32}>
        {/* Sculpted dark obsidian metallic torus knot core */}
        <mesh ref={coreRef} castShadow receiveShadow>
          <torusKnotGeometry args={[0.92, 0.24, 180, 28, 2, 3]} />
          <meshPhysicalMaterial
            color="#0a0c12"
            metalness={0.94}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.07}
            iridescence={0.75}
            iridescenceIOR={1.38}
          />
        </mesh>

        {/* Inner neural wireframe core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.52, 1]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.55}
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Three precision orbital gimbal rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI * 0.36, 0.25, 0]}>
          <torusGeometry args={[1.56, 0.01, 16, 128]} />
          <meshStandardMaterial color="#e5e7eb" metalness={0.9} roughness={0.18} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[Math.PI * 0.14, Math.PI * 0.32, 0.4]}>
          <torusGeometry args={[1.86, 0.01, 16, 128]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.4}
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[-Math.PI * 0.28, -0.35, 0.2]}>
          <torusGeometry args={[2.14, 0.009, 16, 128]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#8b5cf6"
            emissiveIntensity={0.4}
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>
      </Float>
    </group>
  );
};

const CyberSculpture = ({ className = "" }) => {
  const [reducedMotion, setReducedMotion] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    if (mq.addEventListener) {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || reducedMotion) return undefined;
    const handlePointerMove = (e) => {
      if (e.pointerType === "touch") return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [reducedMotion]);

  return (
    <div className={`relative w-full h-full select-none pointer-events-none ${className}`}>
      {/* Ambient studio halo anchored behind sculpture */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-[10%]">
        <div className="w-72 h-72 sm:w-96 sm:h-96 lg:w-[32rem] lg:h-[32rem] rounded-full bg-gradient-to-tr from-violet-600/20 via-transparent to-cyan-400/20 blur-3xl" />
      </div>

      {reducedMotion ? (
        <FallbackOrb />
      ) : (
        <WebGLErrorBoundary>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 6.8], fov: 40 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={0.32} />
            <pointLight position={[-4.5, 2.5, 3.5]} intensity={18} color="#8b5cf6" />
            <pointLight position={[4.5, -2.5, 3.5]} intensity={18} color="#22d3ee" />

            {/* Procedural studio reflections — zero external HDRI fetches */}
            <Environment resolution={256}>
              <Lightformer
                form="rect"
                intensity={2.6}
                color="#f8fafc"
                scale={[8, 3, 1]}
                position={[0, 5, 2]}
                rotation={[Math.PI / 2.2, 0, 0]}
              />
              <Lightformer
                form="ring"
                intensity={3.4}
                color="#8b5cf6"
                scale={5}
                position={[-5, 1, 2]}
                rotation={[0, Math.PI / 2, 0]}
              />
              <Lightformer
                form="ring"
                intensity={3.4}
                color="#22d3ee"
                scale={5}
                position={[5, -1, 2]}
                rotation={[0, -Math.PI / 2, 0]}
              />
              <Lightformer
                form="ring"
                intensity={1.8}
                color="#e0f2fe"
                scale={4}
                position={[0, 1.5, -5]}
                rotation={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.3}
                color="#312e81"
                scale={[10, 4, 1]}
                position={[0, -5, -1]}
                rotation={[-Math.PI / 2, 0, 0]}
              />
            </Environment>

            <SculptureRig pointerRef={pointerRef} />

            <Sparkles
              count={36}
              scale={[8, 5, 4]}
              size={1.4}
              speed={0.25}
              opacity={0.38}
              color="#67e8f9"
            />
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
};

export default CyberSculpture;
