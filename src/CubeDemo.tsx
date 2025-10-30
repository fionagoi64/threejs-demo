import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { useRef } from "react"
import * as THREE from "three"

function RotatingBox() {
  const meshRef = useRef<THREE.Mesh>(null!)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01
    }
  })

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="royalblue" metalness={0.2} roughness={0.4} />
    </mesh>
  )
}

export default function CubeDemo() {
  return (
    <div style={{ width: "100%", height: "480px" }}>
      <Canvas camera={{ position: [2, 2, 5], fov: 50 }}>
        {/* Lights */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        {/* Object */}
        <RotatingBox />

        {/* Orbit Controls */}
        <OrbitControls />
      </Canvas>
    </div>
  )
}
