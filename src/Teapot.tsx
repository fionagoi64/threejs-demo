"use client"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import * as THREE from "three"
import { useRef } from "react"

function LuckyCat() {
  const group = useRef<THREE.Group>(null!)
  const rightPaw = useRef<THREE.Mesh>(null!)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (group.current) group.current.position.y = Math.sin(t * 2) * 0.05
    if (rightPaw.current)
      rightPaw.current.rotation.z = Math.sin(t * 2) * 0.4 + Math.PI / 4
  })

  return (
    <group ref={group}>
      {/* 身体 */}
      <mesh position={[0, -0.2, 0]}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial color="#fff5e1" />
      </mesh>

      {/* 头 */}
      <mesh position={[0, 0.8, 0.25]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#fff5e1" />
      </mesh>

      {/* 耳朵 */}
      <mesh position={[-0.3, 1.25, 0.2]}>
        <coneGeometry args={[0.12, 0.25, 8]} />
        <meshStandardMaterial color="#f5c6a5" />
      </mesh>
      <mesh position={[0.3, 1.25, 0.2]}>
        <coneGeometry args={[0.12, 0.25, 8]} />
        <meshStandardMaterial color="#f5c6a5" />
      </mesh>

      {/* 眼睛 */}
      <mesh position={[-0.15, 0.9, 0.55]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="black" />
      </mesh>
      <mesh position={[0.15, 0.9, 0.55]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="black" />
      </mesh>

      {/* 鼻子 */}
      <mesh position={[0, 0.8, 0.58]}>
        <coneGeometry args={[0.03, 0.05, 8]} />
        <meshStandardMaterial color="pink" />
      </mesh>

      {/* 左爪 */}
      <mesh position={[-0.45, 0.2, 0.4]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.1, 0.1, 0.5, 16]} />
        <meshStandardMaterial color="#fff5e1" />
      </mesh>

      {/* 右爪（招手） */}
      <mesh ref={rightPaw} position={[0.45, 0.2, 0.4]}>
        <cylinderGeometry args={[0.1, 0.1, 0.5, 16]} />
        <meshStandardMaterial color="#fff5e1" />
      </mesh>

      {/* 金币 */}
      <mesh position={[0, -0.8, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.1, 32]} />
        <meshStandardMaterial color="#ffd700" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* 项圈 */}
      <mesh position={[0, 0.45, 0.25]}>
        <torusGeometry args={[0.4, 0.05, 16, 32]} />
        <meshStandardMaterial color="red" />
      </mesh>
    </group>
  )
}

export default function LuckyCatScene() {
  return (
    <div style={{ width: "100%", height: "480px" }}>
      <Canvas camera={{ position: [2, 1.5, 4], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <LuckyCat />
        <OrbitControls />
      </Canvas>
    </div>
  )
}
