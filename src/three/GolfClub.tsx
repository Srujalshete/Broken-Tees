import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export const GolfClub: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null)

  // Animate swing cycles using time modulus
  useFrame((state) => {
    if (groupRef.current) {
      const cycleTime = state.clock.getElapsedTime() % 6.0
      
      // Load/Stance (diagonal orange line coordinate defaults)
      let tx = 0.9, ty = -0.2, tz = 0.0
      let rx = 0.0, ry = 0.0, rz = -0.8
      
      if (cycleTime < 1.8) {
        // Backswing: slowly pull club back and up from diagonal address stance
        const p = cycleTime / 1.8
        const ep = Math.sin(p * Math.PI / 2) // ease-out
        
        tx = THREE.MathUtils.lerp(0.9, 1.1, ep)
        ty = THREE.MathUtils.lerp(-0.2, 1.0, ep)
        tz = THREE.MathUtils.lerp(0.0, -0.4, ep)
        
        rx = THREE.MathUtils.lerp(0.0, 0.35, ep)
        ry = THREE.MathUtils.lerp(0.0, -0.6, ep)
        rz = THREE.MathUtils.lerp(-0.8, 1.45, ep)
      } else if (cycleTime >= 1.8 && cycleTime < 2.3) {
        // Downswing: swing down rapidly to hit the ball
        const p = (cycleTime - 1.8) / 0.5
        const ep = p * p // quadratic acceleration
        
        tx = THREE.MathUtils.lerp(1.1, -0.08, ep)
        ty = THREE.MathUtils.lerp(1.0, -0.25, ep)
        tz = THREE.MathUtils.lerp(-0.4, 0.0, ep)
        
        rx = THREE.MathUtils.lerp(0.35, 0.1, ep)
        ry = THREE.MathUtils.lerp(-0.6, 0.0, ep)
        rz = THREE.MathUtils.lerp(1.45, 0.0, ep)
      } else if (cycleTime >= 2.3 && cycleTime < 3.2) {
        // Follow-through: continue swing forward
        const p = (cycleTime - 2.3) / 0.9
        const ep = Math.sin(p * Math.PI / 2) // ease-out deceleration
        
        tx = THREE.MathUtils.lerp(-0.08, -1.3, ep)
        ty = THREE.MathUtils.lerp(-0.25, 0.65, ep)
        tz = THREE.MathUtils.lerp(0.0, 0.4, ep)
        
        rx = THREE.MathUtils.lerp(0.1, -0.15, ep)
        ry = THREE.MathUtils.lerp(0.0, 0.45, ep)
        rz = THREE.MathUtils.lerp(0.0, -1.65, ep)
      } else if (cycleTime >= 3.2 && cycleTime < 4.8) {
        // Hold follow-through pose
        tx = -1.3
        ty = 0.65
        tz = 0.4
        rx = -0.15
        ry = 0.45
        rz = -1.65
      } else {
        // Reset: return slowly to the diagonal address stance (orange line)
        const p = (cycleTime - 4.8) / 1.2
        const ep = Math.sin(p * Math.PI / 2)
        
        tx = THREE.MathUtils.lerp(-1.3, 0.9, ep)
        ty = THREE.MathUtils.lerp(0.65, -0.2, ep)
        tz = THREE.MathUtils.lerp(0.4, 0.0, ep)
        
        rx = THREE.MathUtils.lerp(-0.15, 0.0, ep)
        ry = THREE.MathUtils.lerp(0.45, 0.0, ep)
        rz = THREE.MathUtils.lerp(-1.65, -0.8, ep)
      }
      
      groupRef.current.position.set(tx, ty, tz)
      groupRef.current.rotation.set(rx, ry, rz)
    }
  })

  return (
    <group ref={groupRef} position={[0.7, -0.2, -0.5]} rotation={[0.0, 0.0, -0.8]}>
      {/* 1. Grip (Premium Tan Leather Stance Grip) */}
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.016, 0.013, 0.5, 16]} />
        <meshStandardMaterial 
          color="#9c6d3e" 
          roughness={0.65} 
          metalness={0.1} 
        />
      </mesh>

      {/* Accent rings on grip */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.014, 0.014, 0.02, 16]} />
        <meshBasicMaterial color="#7ED957" />
      </mesh>

      {/* 2. Steel Shaft (Polished Silver Chrome) */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.013, 0.008, 1.0, 16]} />
        <meshStandardMaterial 
          color="#f0f0f0" 
          metalness={0.95} 
          roughness={0.05} 
        />
      </mesh>

      {/* 3. Graphite/Carbon Lower Shaft Section */}
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[0.008, 0.006, 0.3, 16]} />
        <meshStandardMaterial 
          color="#8a8a8a" 
          metalness={0.9} 
          roughness={0.15} 
        />
      </mesh>

      {/* Hosel connector */}
      <mesh position={[0, -0.7, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.05, 16]} />
        <meshStandardMaterial color="#444444" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* 4. Luxury Driver Clubhead (Polished Platinum Chrome with Glossy Clearcoat) */}
      <group position={[0.08, -0.75, -0.04]} rotation={[0.1, -0.2, -0.2]}>
        {/* Head Shell */}
        <mesh castShadow>
          <boxGeometry args={[0.15, 0.1, 0.18]} />
          <meshPhysicalMaterial 
            color="#dcdcdc" 
            metalness={0.95} 
            roughness={0.05} 
            clearcoat={1.0}
            clearcoatRoughness={0.05}
          />
        </mesh>

        {/* Club Face (Hitting plate) */}
        <mesh position={[-0.076, 0, 0]}>
          <boxGeometry args={[0.005, 0.08, 0.14]} />
          <meshStandardMaterial 
            color="#ffffff" 
            metalness={0.9} 
            roughness={0.1} 
          />
        </mesh>

        {/* Neon green speed slot lines for luxury look */}
        <mesh position={[0, 0.051, 0]}>
          <boxGeometry args={[0.08, 0.002, 0.12]} />
          <meshBasicMaterial color="#7ED957" />
        </mesh>
      </group>
    </group>
  )
}

export default GolfClub
