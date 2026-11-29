import { useMemo } from 'react'
import { Mesh } from 'three'
import { color, mix, sin, time, uv } from 'three/tsl'
import { MeshStandardNodeMaterial, Mesh as WebGPUMesh } from 'three/webgpu'

export interface TslShowcaseProps {
  position?: [number, number, number]
}

/** three と three/webgpu が同じ three.core を使っているか（ホストから借りられていれば同じクラスになる） */
const SHARES_THREE_CORE = WebGPUMesh === Mesh

/**
 * TSL で色を付けた板と、three.core の共有の目印
 *
 * - 板: uv と時間で青〜桃に流れる（WebGPURenderer で TSL が動いている）
 * - 右の箱: 緑なら three/webgpu をホストと共有できている。赤なら自前の three.core を持っている
 *
 * 判定結果は userData にも入れる（DevTools から読めるように）
 */
export const TslShowcase: React.FC<TslShowcaseProps> = ({ position = [-4, 1.5, 4] }) => {
  const material = useMemo(() => {
    const m = new MeshStandardNodeMaterial()
    const wave = sin(time.mul(2).add(uv().x.mul(6))).mul(0.5).add(0.5)
    m.colorNode = mix(color('#3b82f6'), color('#ec4899'), wave)
    return m
  }, [])

  return (
    <group
      position={position}
      name="tsl-showcase"
      userData={{ sharesThreeCore: SHARES_THREE_CORE }}
    >
      <mesh name="tsl-panel" material={material}>
        <planeGeometry args={[2, 1.2]} />
      </mesh>
      <mesh name="tsl-core-marker" position={[1.4, 0, 0]}>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshBasicMaterial color={SHARES_THREE_CORE ? '#2ecc71' : '#e74c3c'} />
      </mesh>
    </group>
  )
}
