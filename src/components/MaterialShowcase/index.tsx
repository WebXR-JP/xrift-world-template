import { useFrame } from '@react-three/fiber'
import { RigidBody } from '@react-three/rapier'
import { useLayoutEffect, useRef } from 'react'
import { Color, type InstancedMesh, type Mesh, Object3D } from 'three'
import { INSTANCE_GRID } from '../../constants'

/** 毎フレーム回す物体（useFrame が WebGPU でも回るか） */
const SpinningKnot: React.FC = () => {
  const ref = useRef<Mesh>(null)
  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.x += delta * 0.6
    ref.current.rotation.y += delta * 0.9
  })
  return (
    <mesh ref={ref} position={[0, 2, 0]} castShadow>
      <torusKnotGeometry args={[0.6, 0.2, 128, 16]} />
      <meshPhysicalMaterial color="#4a90e2" metalness={0.3} roughness={0.2} clearcoat={1} />
    </mesh>
  )
}

/** InstancedMesh（色をインスタンスごとに変える） */
const InstancedGrid: React.FC = () => {
  const ref = useRef<InstancedMesh>(null)
  const { count, spacing } = INSTANCE_GRID
  const total = count * count

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const dummy = new Object3D()
    const color = new Color()
    for (let i = 0; i < total; i++) {
      const x = (i % count) - (count - 1) / 2
      const z = Math.floor(i / count) - (count - 1) / 2
      dummy.position.set(x * spacing, 0.25, z * spacing)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
      mesh.setColorAt(i, color.setHSL(i / total, 0.7, 0.55))
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [count, spacing, total])

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, total]} position={[-8, 0, -8]} castShadow>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial />
    </instancedMesh>
  )
}

/**
 * WebGPURenderer で描けるか確かめる物体（ShaderMaterial・onBeforeCompile は使わない）
 */
export const MaterialShowcase: React.FC = () => (
  <group>
    <SpinningKnot />
    <InstancedGrid />
    {/* 物理で落ちる箱（Rapier と描画の両方） */}
    <RigidBody position={[3, 4, 0]} colliders="cuboid">
      <mesh castShadow>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial color="#e94e77" roughness={0.5} />
      </mesh>
    </RigidBody>
    <mesh position={[-3, 1, 0]} castShadow>
      <sphereGeometry args={[0.7, 48, 32]} />
      <meshStandardMaterial color="#f5f5f5" metalness={1} roughness={0.15} />
    </mesh>
    <mesh position={[0, 0.6, -4]}>
      <sphereGeometry args={[0.5, 32, 16]} />
      <meshBasicMaterial color="#ffd54f" transparent opacity={0.5} />
    </mesh>
  </group>
)
