import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export const GolfBall: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null)

  // Generate a pixel-perfect procedural normal map for spherical dimples
  const normalTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 512
    const ctx = canvas.getContext('2d')
    
    if (ctx) {
      ctx.fillStyle = 'rgb(128, 128, 255)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imgData.data
      
      const rows = 36
      const cols = 72
      const radius = 5
      
      for (let r = 0; r < rows; r++) {
        const xOffset = (r % 2) * (canvas.width / cols / 2)
        const cy = (r + 0.5) * (canvas.height / rows)
        
        for (let c = 0; c < cols; c++) {
          const cx = (c * (canvas.width / cols)) + xOffset
          const minX = Math.max(0, Math.floor(cx - radius))
          const maxX = Math.min(canvas.width - 1, Math.ceil(cx + radius))
          const minY = Math.max(0, Math.floor(cy - radius))
          const maxY = Math.min(canvas.height - 1, Math.ceil(cy + radius))
          
          for (let y = minY; y <= maxY; y++) {
            for (let x = minX; x <= maxX; x++) {
              const dx = x - cx
              const dy = y - cy
              const distSq = dx * dx + dy * dy
              
              if (distSq < radius * radius) {
                const nx = dx / radius
                const ny = dy / radius
                const nz = Math.sqrt(1.0 - Math.min(1.0, nx * nx + ny * ny))
                
                const rVal = Math.floor((-nx + 1.0) * 127.5)
                const gVal = Math.floor((-ny + 1.0) * 127.5)
                const bVal = Math.floor((nz + 1.0) * 127.5)
                
                const idx = (y * canvas.width + x) * 4
                data[idx] = rVal
                data[idx + 1] = gVal
                data[idx + 2] = bVal
              }
            }
          }
        }
      }
      ctx.putImageData(imgData, 0, 0)
    }
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    return texture
  }, [])

  // Animate flight cycles deterministically using time modulus
  useFrame((state) => {
    if (meshRef.current) {
      const cycleTime = state.clock.getElapsedTime() % 6.0
      
      if (cycleTime < 2.3) {
        // Pre-impact: sits static at the bottom of the viewport
        meshRef.current.position.set(0, -1.0, 0)
        meshRef.current.scale.setScalar(0.22) // Small on page load
        
        meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.12
        meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.04) * 0.08
        
        const targetX = state.pointer.x * 0.25
        const targetY = state.pointer.y * 0.25
        meshRef.current.rotation.y += (targetX - meshRef.current.rotation.y) * 0.05
        meshRef.current.rotation.x += (-targetY - meshRef.current.rotation.x) * 0.05
      } else if (cycleTime >= 2.3 && cycleTime < 4.5) {
        // Flight: flies off, growing dynamically in size
        const dt = cycleTime - 2.3
        
        const px = dt * 7.5
        const py = -1.0 + dt * 3.5 - 4.9 * dt * dt // projectile motion relative to y = -1.0
        const pz = dt * -2.2
        
        meshRef.current.position.set(px, py, pz)
        
        // Scale grows from 0.22 to ~1.21 as it sails off
        const scaleVal = 0.22 + dt * 0.45
        meshRef.current.scale.setScalar(scaleVal)
        
        // Spin rapidly
        meshRef.current.rotation.x += 0.8
        meshRef.current.rotation.y += 0.5
      } else if (cycleTime >= 4.5 && cycleTime < 5.0) {
        // Invisible phase
        meshRef.current.scale.setScalar(0)
      } else {
        // Reset: Fade back in (re-scale) onto stance
        const dt = cycleTime - 5.0
        const scaleVal = 0.22 * Math.min(1, dt * 1.5)
        meshRef.current.position.set(0, -1.0, 0)
        meshRef.current.scale.setScalar(scaleVal)
        meshRef.current.rotation.set(0, 0, 0)
      }
    }
  })

  return (
    <mesh ref={meshRef} castShadow receiveShadow position={[0, -1.0, 0]} scale={0.22}>
      <sphereGeometry args={[1, 128, 128]} />
      <meshPhysicalMaterial
        color="#ffffff"
        roughness={0.12}
        metalness={0.02}
        normalMap={normalTexture}
        normalScale={new THREE.Vector2(0.35, 0.35)}
        clearcoat={1.0}
        clearcoatRoughness={0.08}
        reflectivity={0.9}
      />
    </mesh>
  )
}
export default GolfBall
