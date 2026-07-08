import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ImpactSparksProps {
  count?: number
}

export const ImpactSparks: React.FC<ImpactSparksProps> = ({ count = 60 }) => {
  const pointsRef = useRef<THREE.Points>(null)

  // Generate random directions and colors for the spark burst
  const [directions, positions, colors] = useMemo(() => {
    const dirs = new Float32Array(count * 3)
    const pos = new Float32Array(count * 3)
    const cols = new Float32Array(count * 3)

    const colorSpark = new THREE.Color('#7ED957') // Golf Green glow
    const colorWhite = new THREE.Color('#ffffff') // Spark White flash

    for (let i = 0; i < count; i++) {
      // Directions: spherical coordinates favoring the hit direction (forward, right, up)
      const theta = Math.random() * Math.PI * 0.4 // favor right-up
      const phi = (Math.random() - 0.2) * Math.PI * 0.5

      const speed = 2.0 + Math.random() * 4.0 // velocity speed
      
      dirs[i * 3] = Math.cos(theta) * Math.cos(phi) * speed // X (forward/right)
      dirs[i * 3 + 1] = Math.sin(theta) * speed // Y (up)
      dirs[i * 3 + 2] = Math.sin(phi) * speed // Z (scatter)

      // Start positions at the impact point on the tee
      pos[i * 3] = 0
      pos[i * 3 + 1] = -1.0
      pos[i * 3 + 2] = 0

      // Color mix
      const col = Math.random() > 0.3 ? colorSpark : colorWhite
      cols[i * 3] = col.r
      cols[i * 3 + 1] = col.g
      cols[i * 3 + 2] = col.b
    }

    return [dirs, pos, cols]
  }, [count])

  useFrame((state) => {
    if (pointsRef.current) {
      const cycleTime = state.clock.getElapsedTime() % 6.0
      const mat = pointsRef.current.material as THREE.PointsMaterial

      if (cycleTime >= 2.3 && cycleTime < 3.1) {
        // Active explosion phase
        const dt = cycleTime - 2.3
        const posAttr = pointsRef.current.geometry.attributes.position
        const posArray = posAttr.array as Float32Array

        for (let i = 0; i < count; i++) {
          // Move particles outward along their randomized direction vectors
          posArray[i * 3] = 0 + directions[i * 3] * dt
          posArray[i * 3 + 1] = -1.0 + directions[i * 3 + 1] * dt
          posArray[i * 3 + 2] = 0 + directions[i * 3 + 2] * dt
        }

        posAttr.needsUpdate = true
        pointsRef.current.scale.setScalar(1.0)
        
        // Fade out opacity smoothly
        mat.opacity = 1.0 - (dt / 0.8)
      } else {
        // Idle phase: hide particles
        pointsRef.current.scale.setScalar(0.0)
        mat.opacity = 0
      }
    }
  })

  const sparkTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 16
    canvas.height = 16
    const ctx = canvas.getContext('2d')
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8)
      grad.addColorStop(0, 'rgba(255,255,255,1)')
      grad.addColorStop(0.3, 'rgba(126,217,87,0.8)')
      grad.addColorStop(1, 'rgba(126,217,87,0)')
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
        size={0.15}
        map={sparkTexture}
        transparent
        vertexColors
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        opacity={0}
      />
    </points>
  )
}

export default ImpactSparks
