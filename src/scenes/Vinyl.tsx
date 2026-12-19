import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
function Record() {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    ref.current!.rotation.z -= Math.min(0.06, dt) * 1.55;
  });
  return (
    <group rotation={[-0.42, 0, 0]}>
      <group ref={ref}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.95, 1.95, 0.12, 128]} />
          <meshStandardMaterial
            color="#171629"
            metalness={0.55}
            roughness={0.26}
          />
        </mesh>
        {Array.from({ length: 46 }, (_, i) => (
          <mesh key={i} position-z={0.06}>
            <torusGeometry args={[0.73 + i * 0.026, 0.007, 5, 128]} />
            <meshStandardMaterial
              color="#524762"
              metalness={0.65}
              roughness={0.4}
            />
          </mesh>
        ))}
        <mesh position-z={0.065}>
          <ringGeometry args={[0.07, 0.7, 64]} />
          <meshStandardMaterial color="#bd557b" />
        </mesh>
        <mesh position={[0, 0.38, 0.08]}>
          <octahedronGeometry args={[0.15]} />
          <meshStandardMaterial color="#ffe5ac" />
        </mesh>
        <mesh position-z={0.08}>
          <circleGeometry args={[0.065]} />
          <meshBasicMaterial color="#08081a" />
        </mesh>
      </group>
    </group>
  );
}
export default function Vinyl({ play }: { play: boolean }) {
  return (
    <div className="record">
      <Canvas
        frameloop={play ? "always" : "demand"}
        camera={{ position: [0, 0, 5], fov: 46 }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={1.4} />
        <directionalLight position={[1, 3, 4]} intensity={2} />
        <pointLight position={[-2, 3, 3]} intensity={45} color="#ffd0ed" />
        <Record />
      </Canvas>
    </div>
  );
}
