import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, Stars } from "@react-three/drei";

function Earth() {
  return (
    <mesh rotation={[0.3, 0.4, 0]}>
      <Sphere args={[2, 64, 64]}>
        <meshStandardMaterial
          color="#1f6fff"
          metalness={0.2}
          roughness={0.8}
        />
      </Sphere>
    </mesh>
  );
}

export default function EarthScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      style={{ width: "420px", height: "420px" }}
    >
      <ambientLight intensity={2} />
      <directionalLight position={[5, 5, 5]} intensity={2} />

      <Stars
        radius={80}
        depth={50}
        count={4000}
        factor={4}
        fade
      />

      <Earth />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.4}
      />
    </Canvas>
  );
}