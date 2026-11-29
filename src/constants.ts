export const WORLD_CONFIG = {
  size: 40,
  wallHeight: 5,
  wallThickness: 0.5,
} as const

export const COLORS = {
  ground: '#90EE90',
  wall: '#8B4513',
} as const

/** RendererIndicator の色（緑: WebGPU / 橙: WebGPURenderer の WebGL2 / 赤: WebGLRenderer） */
export const INDICATOR_COLORS = {
  webgpuBackend: '#2ecc71',
  webgl2Backend: '#f39c12',
  webglRenderer: '#e74c3c',
} as const

/** InstancedMesh の並び（count × count 個） */
export const INSTANCE_GRID = {
  count: 12,
  spacing: 0.8,
} as const

/**
 * 最初から置くテスト用アイテム（xrift-webgpu-test-item の3版）。id は手元の DB に入れる値
 * xrift.json の world.items にも同じ id を書く
 */
export const TEST_ITEMS = [
  { placementId: 'test-item-webgl', itemId: '00000000-0000-4000-8000-0000000000c1', x: -2 },
  { placementId: 'test-item-webgpu', itemId: '00000000-0000-4000-8000-0000000000c2', x: 0 },
  { placementId: 'test-item-both', itemId: '00000000-0000-4000-8000-0000000000c3', x: 2 },
] as const
