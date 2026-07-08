import React from 'react'

export const GolfTee: React.FC = () => {
  return (
    <group position={[0, -0.8, 0]}>
      {/* Beautiful Gold Aura Ring on the turf directly beneath the ball */}
      <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.2, 0.25, 32]} />
        <meshBasicMaterial color="#D4AF37" side={2} />
      </mesh>
    </group>
  )
}
export default GolfTee
