"use client"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import * as THREE from "three"
import { useRef, useEffect, useState } from "react"

function Cat() {
  const group = useRef<THREE.Group>(null!)
  const leftArm = useRef<THREE.Group>(null!)
  const rightArm = useRef<THREE.Group>(null!)

  const [armRotation, setArmRotation] = useState(0)

  // Keyboard control: ↑ / ↓
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") {
        setArmRotation((prev) => Math.min(prev - 0.1, -Math.PI / 6))
      } else if (e.key === "ArrowDown") {
        setArmRotation((prev) => Math.max(prev + 0.1, Math.PI / 3))
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Breathing + arm animation
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (group.current) {
      group.current.position.y = Math.sin(t * 2) * 0.05
    }
    if (leftArm.current) {
      leftArm.current.rotation.z = armRotation - 2
    }
    if (rightArm.current) {
      rightArm.current.rotation.z = -armRotation + 2
    }
  })

  return (
    <group ref={group}>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial color="#d8b48a" />
      </mesh>

      {/* Head */}
      <mesh position={[0, 0.7, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#d8b48a" />
      </mesh>

      {/* Ears */}
      <mesh position={[-0.25, 1.0, 0]}>
        <coneGeometry args={[0.15, 0.25, 8]} />
        <meshStandardMaterial color="#b58863" />
      </mesh>
      <mesh position={[0.25, 1.0, 0]}>
        <coneGeometry args={[0.15, 0.25, 8]} />
        <meshStandardMaterial color="#b58863" />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.15, 0.75, 0.35]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="black" />
      </mesh>
      <mesh position={[0.15, 0.75, 0.35]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="black" />
      </mesh>

      {/* Nose */}
      <mesh position={[0, 0.65, 0.4]}>
        <coneGeometry args={[0.03, 0.05, 8]} />
        <meshStandardMaterial color="pink" />
      </mesh>

      {/* Left Arm (招财 arm) */}
      <group ref={leftArm} position={[-0.45, 0.35, 0.2]}>
        {/* Move geometry down so rotation pivot is at shoulder */}
        <group position={[0, -0.25, 0]}>
          <mesh>
            <cylinderGeometry args={[0.08, 0.08, 0.5, 16]} />
            <meshStandardMaterial color="#d8b48a" />
          </mesh>
          {/* Paw */}
          <mesh position={[0, -0.3, 0]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#f5d6a0" />
          </mesh>
        </group>
      </group>

      {/* Right Arm */}
      <group ref={rightArm} position={[0.45, 0.35, 0.2]}>
        <group position={[0, -0.25, 0]}>
          <mesh>
            <cylinderGeometry args={[0.08, 0.08, 0.5, 16]} />
            <meshStandardMaterial color="#d8b48a" />
          </mesh>
          <mesh position={[0, -0.3, 0]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#f5d6a0" />
          </mesh>
        </group>
      </group>

      {/* Tail */}
      <mesh position={[0, 0.2, -0.6]} rotation={[Math.PI / 4, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.8, 8]} />
        <meshStandardMaterial color="#b58863" />
      </mesh>
    </group>
  )
}

export default function CatDemo() {
  return (
    <div style={{ width: "100%", height: "480px" }}>
      <Canvas camera={{ position: [2, 1.5, 4], fov: 50 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Cat />
        <OrbitControls />
      </Canvas>
    </div>
  )
}
