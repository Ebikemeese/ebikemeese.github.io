import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import type { Points as ThreePoints } from "three";
import { useTheme } from "../../context/ThemeContext";

// Zero-dependency pure math sphere point generator
function generateSpherePoints(count = 3000, radius = 1.2) {
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = Math.cbrt(Math.random()) * radius;

    points[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    points[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    points[i * 3 + 2] = r * Math.cos(phi);
  }
  return points;
}

const StarField = ({ isDark }: { isDark: boolean }) => {
  const ref = useRef<ThreePoints>(null!);
  const [sphere] = useState(() => generateSpherePoints(1200, 1.2));

  useFrame((state, delta) => {
    if (ref.current) {
      // Steady drift + subtle cursor parallax
      ref.current.rotation.x += (-delta / 10) + (state.pointer.y * 0.12 - ref.current.rotation.x) * 0.02;
      ref.current.rotation.y += (-delta / 15) + (state.pointer.x * 0.12 - ref.current.rotation.y) * 0.02;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color={isDark ? "#a78bfa" : "#4f46e5"}
          opacity={isDark ? 0.85 : 0.45}
          size={0.003}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  const { isDark } = useTheme();

  return (
    <div className="w-full h-full absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Suspense fallback={null}>
          <StarField isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default StarsCanvas;
