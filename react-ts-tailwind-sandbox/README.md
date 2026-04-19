# React + TypeScript + Tailwind Sandbox

このプロジェクトは、React/TypeScript/Tailwind を同時に学ぶための最小サンドボックスです。

## セットアップ

```bash
npm install
npm run dev
```

ブラウザで `http://localhost:5173` を開いてください。

---

## このサンドボックスで学べること

### 1) React: 画面が「状態」に応じて再描画される

- `src/App.tsx` の `count` は `useState` で管理しています。
- `+1`/`-1` ボタンで state を更新すると、`Counter value` が即時に変わります。

### 2) TypeScript: 型でミスを予防できる

- `ProfileCardProps` で、親コンポーネントから渡すデータの型を定義しています。
- 例えば `name` には文字列しか渡せないため、実装ミスを早めに検出できます。

### 3) Tailwind: クラス変更が見た目に直結する

- `Toggle Tailwind style` ボタンで `isHighlighted` state を切り替えています。
- state に応じて `panelClassName` が変わり、背景色や枠線が変化します。

---

## 「保存すると画面に反映される」仕組み（HMR）

開発サーバーは HMR（Hot Module Replacement）を有効にしています。

1. `src/App.tsx` を編集する
2. 保存する
3. ブラウザが差分を受け取り、ほぼ即時に表示が更新される

ページ全体を手動リロードしなくても反映されるので、試行錯誤が速くなります。

---

## 練習メニュー

1. `h1` の `text-2xl` を `text-3xl` に変えて保存する（文字サイズが変わる）
2. `+1` ボタンの背景色クラス `bg-slate-900` を `bg-emerald-600` に変える
3. `ProfileCard` に `favoriteTech` props を追加して表示する
4. `count` の型を `number` 以外にして TypeScript エラーを確認する
