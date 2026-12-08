import { useThree } from '@react-three/fiber'
import { useMemo } from 'react'
import { INDICATOR_COLORS } from '../../constants'

type RendererKind = keyof typeof INDICATOR_COLORS

interface RendererLike {
  isWebGPURenderer?: boolean
  backend?: { isWebGPUBackend?: boolean }
}

/** いま描いているレンダラーとバックエンドを判定する */
const detectRenderer = (gl: RendererLike): RendererKind => {
  if (!gl.isWebGPURenderer) return 'webglRenderer'
  return gl.backend?.isWebGPUBackend ? 'webgpuBackend' : 'webgl2Backend'
}

export interface RendererIndicatorProps {
  position?: [number, number, number]
}

/**
 * レンダラーの目印（VR の中で見て分かるように色で示す）
 *
 * - 緑: WebGPURenderer + WebGPU バックエンド
 * - 橙: WebGPURenderer + WebGL2 バックエンド（WebGPU が使えず落ちた）
 * - 赤: WebGLRenderer
 *
 * 判定結果は userData.renderer にも入れる（DevTools から読めるように）
 */
export const RendererIndicator: React.FC<RendererIndicatorProps> = ({ position = [0, 2, 4] }) => {
  // v10 では state.renderer が正。state.gl は非推奨で、読むと警告が出る。
  // 開発用の依存がまだ R3F 9（state.renderer が無い）なので、無いときだけ gl に戻す
  const renderer = useThree(
    (state) => ((state as { renderer?: unknown }).renderer ?? state.gl) as RendererLike,
  )
  const kind = useMemo(() => detectRenderer(renderer), [renderer])

  return (
    <group position={position} name="renderer-indicator" userData={{ renderer: kind }}>
      <mesh castShadow>
        <boxGeometry args={[1.6, 0.6, 0.1]} />
        <meshStandardMaterial
          color={INDICATOR_COLORS[kind]}
          emissive={INDICATOR_COLORS[kind]}
          emissiveIntensity={0.6}
        />
      </mesh>
    </group>
  )
}
