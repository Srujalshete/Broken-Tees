import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface EnvironmentParticlesProps {
  count?: number
}

export const EnvironmentParticles: React.FC<EnvironmentParticlesProps> = ({ count = 250 }) => {
  const pointsRef = useRef<THREE.Points>(null)

  // Generate random coordinates and speeds
  const [positions, velocities, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const vel = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const color1 = new THREE.Color('#7ED957') // Golf Green
    const color2 = new THREE.Color('#ffffff') // Luxury Accent White
    const tempColor = new THREE.Color()

    for (let i = 0; i < count; i++) {
      // Position spread
      pos[i * 3] = (Math.random() - 0.5) * 12
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10

      // Velocity drift
      vel[i * 3] = (Math.random() - 0.5) * 0.015 // X drift
      vel[i * 3 + 1] = Math.random() * 0.01 + 0.005 // Y rising speed
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.015 // Z drift

      // Interleave green and white colors
      const chosenColor = Math.random() > 0.4 ? color1 : color2
      tempColor.copy(chosenColor).multiplyScalar(0.8 + Math.random() * 0.4)
      col[i * 3] = tempColor.r
      col[i * 3 + 1] = tempColor.g
      col[i * 3 + 2] = tempColor.b
    }

    return [pos, vel, col]
  }, [count])

  useFrame(() => {
    if (pointsRef.current) {
      const positionAttr = pointsRef.current.geometry.attributes.position
      const posArray = positionAttr.array as Float32Array

      for (let i = 0; i < count; i++) {
        // Apply velocity
        posArray[i * 3] += velocities[i * 3]
        posArray[i * 3 + 1] += velocities[i * 3 + 1]
        posArray[i * 3 + 2] += velocities[i * 3 + 2]

        // Reset if particles float too high or too wide
        if (posArray[i * 3 + 1] > 4) {
          posArray[i * 3 + 1] = -4
          posArray[i * 3] = (Math.random() - 0.5) * 12
          posArray[i * 3 + 2] = (Math.random() - 0.5) * 10
        }
      }

      positionAttr.needsUpdate = true
      pointsRef.current.rotation.y += 0.0005 // slow background orbit
    }
  })

  // Create a small circle texture for round particles instead of squares
  const particleTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 16
    canvas.height = 16
    const ctx = canvas.getContext('2d')
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8)
      grad.addColorStop(0, 'rgba(255,255,255,1)')
      grad.addColorStop(0.5, 'rgba(255,255,255,0.5)')
      grad.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 16, 16)
    }
    return new THREE.CanvasTexture(canvas)
  }, [])

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        map={particleTexture}
        transparent
        vertexColors
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        opacity={0.8}
      />
    </points>
  )
}
export default EnvironmentParticles
