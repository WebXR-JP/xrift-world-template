import { Item, Mirror, SpawnPoint } from '@xrift/world-components'
import { RigidBody } from '@react-three/rapier'
import { useRef } from 'react'
import { Mesh } from 'three'
import { MaterialShowcase } from './components/MaterialShowcase'
import { RendererIndicator } from './components/RendererIndicator'
import { Skybox } from './components/Skybox'
import { TslShowcase } from './components/TslShowcase'
import { COLORS, TEST_ITEMS, WORLD_CONFIG } from './constants'

export interface WorldProps {
  position?: [number, number, number]
  scale?: number
}

export const World: React.FC<WorldProps> = ({ position = [0, 0, 0], scale = 1 }) => {
  const groundRef = useRef<Mesh>(null)
  const worldSize = WORLD_CONFIG.size * scale
  const wallHeight = WORLD_CONFIG.wallHeight * scale
  const wallThickness = WORLD_CONFIG.wallThickness * scale

  return (
    <group position={position} scale={scale}>

      {/* ========== 環境・照明 ========== */}
      <Skybox radius={500} />
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-camera-far={80}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
      />
      <RigidBody type="fixed" colliders="cuboid" restitution={0} friction={0}>
        <mesh ref={groundRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[worldSize, worldSize]} />
          <meshLambertMaterial color={COLORS.ground} />
        </mesh>
      </RigidBody>

      {/* ========== 壁 ========== */}
      <RigidBody type="fixed" colliders="cuboid" restitution={0} friction={0}>
        <mesh position={[worldSize / 2, wallHeight / 2, 0]} castShadow>
          <boxGeometry args={[wallThickness, wallHeight, worldSize]} />
          <meshLambertMaterial color={COLORS.wall} />
        </mesh>
      </RigidBody>
      <RigidBody type="fixed" colliders="cuboid" restitution={0} friction={0}>
        <mesh position={[-worldSize / 2, wallHeight / 2, 0]} castShadow>
          <boxGeometry args={[wallThickness, wallHeight, worldSize]} />
          <meshLambertMaterial color={COLORS.wall} />
        </mesh>
      </RigidBody>
      <RigidBody type="fixed" colliders="cuboid" restitution={0} friction={0}>
        <mesh position={[0, wallHeight / 2, worldSize / 2]} castShadow>
          <boxGeometry args={[worldSize, wallHeight, wallThickness]} />
          <meshLambertMaterial color={COLORS.wall} />
        </mesh>
      </RigidBody>
      <RigidBody type="fixed" colliders="cuboid" restitution={0} friction={0}>
        <mesh position={[0, wallHeight / 2, -worldSize / 2]} castShadow>
          <boxGeometry args={[worldSize, wallHeight, wallThickness]} />
          <meshLambertMaterial color={COLORS.wall} />
        </mesh>
      </RigidBody>

      {/* ========== WebGPU の確認 ========== */}
      <RendererIndicator position={[0, 2, 4]} />
      <MaterialShowcase />
      <TslShowcase position={[-4, 1.5, 4]} />
      {/* 反射の解像度上限。既定の 512 では 4x3m の鏡を近くで見ると粗いため、長辺 2048 まで許す。
          画面上で小さく見えているときは Mirror 側で描画範囲が自動で縮むので、遠くでの負荷は増えない */}
      <Mirror
        position={[5, 1.8, 5]}
        rotation={[0, -Math.PI / 5, 0]}
        size={[4, 3]}
        textureResolution={2048}
      />

      {/* ========== アイテムの対応レンダラー（左から WebGL 専用・WebGPU 専用・両対応） ========== */}
      {TEST_ITEMS.map((item) => (
        <Item
          key={item.placementId}
          placementId={item.placementId}
          itemId={item.itemId}
          position={[item.x, 0, 5]}
        />
      ))}

      {/* ========== スポーン ========== */}
      <group position={[0, 0, 8]}>
        <SpawnPoint />
      </group>
    </group>
  )
}
