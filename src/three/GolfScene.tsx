import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import GolfBall from './GolfBall'
import GolfClub from './GolfClub'
import ImpactSparks from './ImpactSparks'
import EnvironmentParticles from './EnvironmentParticles'

export const GolfScene: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[450px] md:min-h-[600px] relative">
      {/* Dynamic background ambient glowing light, adapting to light/dark themes */}
      <div className="absolute inset-0 bg-radial-theme pointer-events-none z-0" />

      <Canvas
        shadows
        camera={{ position: [0, 0.5, 4.2], fov: 45 }}
        className="w-full h-full z-10"
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />

          {/* Key Light (Spotlight) */}
          <spotLight
            position={[5, 10, 5]}
            angle={0.3}
            penumbra={1}
            intensity={2.8}
            castShadow
            shadow-mapSize={2048}
            shadow-bias={-0.0001}
          />

          {/* Neon Green Fill Light from bottom/side */}
          <pointLight
            position={[-4, -2, -2]}
            intensity={2}
            color="#7ED957"
          />

          {/* Luxury Rim Light from top-back */}
          <directionalLight
            position={[-3, 5, -5]}
            intensity={4.0}
            color="#ffffff"
          />

          {/* Soft Centered Glow Light */}
          <pointLight
            position={[0, 0, 0]}
            intensity={2.0}
            distance={3}
            color="#7ED957"
          />

          {/* Offset active golf elements to the right side of the screen for layout framing */}
          <group position={[1.5, -0.1, 0]}>
            <GolfBall />
            <GolfClub />
            <ImpactSparks />
          </group>

          {/* Fine green aura environment particles floating around the center */}
          <EnvironmentParticles count={250} />

          {/* Orbit Controls for interactive mouse drag, locking panning/zoom */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.7}
            autoRotate={false}
            enableDamping
            dampingFactor={0.05}
          />
        </Suspense>
      </Canvas>

      {/* Luxury interaction instructions */}

    </div>
  )
}

export default GolfScene
