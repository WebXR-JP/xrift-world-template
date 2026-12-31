# XRift World Template

XRiftで動作するWebXRワールドを作成するための公式テンプレートです。

## 概要

このテンプレートは、XRift CLIで新しいワールドプロジェクトを作成する際に使用されます。React Three Fiber、Rapier物理エンジン、Three.jsを使用した3Dワールドの基本構成がセットアップ済みで、すぐに開発を始められます。

## このテンプレートに含まれる機能

- **React Three Fiber**: Reactコンポーネントとして3Dシーンを構築
- **Rapier物理エンジン**: リアルな物理演算（衝突判定、重力など）
- **Three.js**: WebGLベースの3Dグラフィックス
- **Module Federation**: XRiftプラットフォームでの動的読み込み対応（`three/addons` を shared 依存として利用可能）
- **TypeScript**: 型安全な開発環境
- **サンプルワールド**: 物理演算やオブジェクト配置の実装例

## 使い方

### 1. XRift CLIをインストール

```bash
npm install -g @xrift/cli
```

### 2. XRiftにログイン

```bash
xrift login
```

### 3. 新しいワールドプロジェクトを作成

```bash
xrift create world my-world
```

### 4. 開発サーバーを起動

```bash
cd my-world
npm install
npm run dev
```

ブラウザで http://localhost:5173 を開くと、一人称視点でワールドを確認できます。

| 操作 | キー |
|------|------|
| 視点操作 | 画面クリックでマウスロック → マウス移動 |
| 移動 | W / A / S / D |
| ジャンプ | Space・E |
| インタラクト | 照準を合わせてクリック |
| マウスロック解除 | ESC |
| ダッシュボードを開く | ESC（マウスロックしていないとき）・右上の ☰ |

#### デバッグウィンドウで確かめる

ダッシュボードの「開発向け設定」でデバッグウィンドウをオンにすると、本番と同じく画面の左に FPS・ジオメトリとテクスチャの数・VRAM の概算・位置や移動の状態が出ます。物を置く位置や、ワールドの重さを確かめるのに使えます。

#### スマートフォンの操作で確かめる

Chrome の DevTools のデバイスモード（タッチ）で開くと、本番と同じ仮想ジョイスティックとボタン（掴む／離す・インタラクト・ジャンプ）が出ます。画面をなぞると見回せます。同じ LAN のスマートフォンからは `npm run dev -- --host` で開けます。

#### VR で確かめる

画面右上の「🥽 Enter VR」から VR に入れます。ヘッドセットが無くても、localhost ではエミュレーター（Meta Quest 3 相当）の操作パネルでコントローラーを動かして試せます。

| 操作 | コントローラー |
|------|------|
| 移動 | 左スティック |
| 回転 | 右スティック（45° ずつ） |
| ジャンプ・座席から降りる | A |
| インタラクト | トリガー（手はピンチ） |
| 掴む / 置く | グリップを握る / 離す（持っている手のトリガーで「使う」） |

ヘッドセット（Quest など）で開くときは、WebXR に HTTPS が必要なので次のコマンドで起動し、ヘッドセットのブラウザで表示される `https://<PC の IP>:5173` を開きます（自己署名の証明書なので、警告が出たら続行してください）。

```bash
npm run dev:vr
```

### 5. ビルド

```bash
npm run build
```

## 開発コマンド

```bash
# 開発サーバー起動（ホットリロード有効）
npm run dev

# ヘッドセットから開ける HTTPS の開発サーバー起動
npm run dev:vr

# プロダクションビルド
npm run build

# ビルド結果のプレビュー
npm run preview

# TypeScript型チェック
npm run typecheck
```

## 物理設定（physics）

xrift.jsonの`world.physics`セクションでワールドの物理動作をカスタマイズできます。

| 設定 | 型 | デフォルト | 説明 |
|------|-----|---------|------|
| `gravity` | number | 9.81 | 重力の強さ |
| `allowInfiniteJump` | boolean | true | 無限ジャンプを許可するか |
| `allowFly` | boolean | true | 浮遊モード（フライモード）を許可するか |
| `respawnThreshold` | number | -10 | この高さ（Y 座標）を下回るとスポーン地点へ戻す。スポーン地点より低くする |
| `moveSpeed` | number | 5 | 歩く速さ（m/s、1〜15）。ダッシュは常にこの 1.5 倍 |

### 例：アスレチックワールド（無限ジャンプ禁止）

```json
{
  "world": {
    "physics": {
      "allowInfiniteJump": false
    }
  }
}
```

### 例：低重力ワールド

```json
{
  "world": {
    "physics": {
      "gravity": 3.0
    }
  }
}
```

## AI Agent Skills

AIコーディングエージェントを使ってワールドを制作する場合、以下のコマンドでXRiftワールド制作に必要な情報をエージェントに取り込めます。

```bash
npx skills add WebXR-JP/xrift-skills
```

対応エージェント: Claude Code, Cursor, Copilot, Codex 等（40以上）

## ドキュメント

ワールド開発の詳細（アセットの読み込み、SpawnPoint、Interactable、useInstanceStateなど）については、公式ドキュメントをご覧ください。

**[docs.xrift.net](https://docs.xrift.net)**

## 関連リンク

- [xrift-world-components](https://github.com/WebXR-JP/xrift-world-components) - ワールド開発用コンポーネントライブラリ
- [xrift-cli](https://github.com/WebXR-JP/xrift-cli) - XRift CLI
- [XRift](https://xrift.net) - XRiftプラットフォーム

## サポート

- Issues: [GitHub Issues](https://github.com/WebXR-JP/xrift-world-template/issues)

## ライセンス

MIT
