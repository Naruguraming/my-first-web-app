import { useMemo, useState } from 'react'

type ProfileCardProps = {
  name: string
  role: string
  target: string
}

function ProfileCard({ name, role, target }: ProfileCardProps) {
  return (
    <section className="rounded-xl border border-slate-300 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Propsプレビュー</h2>
      <p className="mt-2 text-sm text-slate-700">
        名前: <span className="font-medium">{name}</span>
      </p>
      <p className="text-sm text-slate-700">
        役割: <span className="font-medium">{role}</span>
      </p>
      <p className="text-sm text-slate-700">
        目標: <span className="font-medium">{target}</span>
      </p>
    </section>
  )
}

function App() {
  const [name, setName] = useState('新米エンジニア')
  const [count, setCount] = useState(0)
  const [isHighlighted, setIsHighlighted] = useState(false)

  const title = useMemo(() => `${name}の React + TypeScript サンドボックス`, [name])

  const panelClassName = isHighlighted
    ? 'rounded-2xl border border-indigo-300 bg-indigo-50 p-5 transition'
    : 'rounded-2xl border border-slate-300 bg-white p-5 transition'

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">
      <div className="mx-auto grid w-full max-w-3xl gap-6">
        <header>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-2 text-sm text-slate-700">
            <code className="rounded bg-slate-200 px-1 py-0.5">src/App.tsx</code> を編集して保存すると
            HMR（ホットリロード）で即時に反映されます。
          </p>
        </header>

        <ProfileCard
          name={name}
          role="React + TypeScript 学習者"
          target="自信を持って機能開発できるようになる"
        />

        <section className={panelClassName}>
          <h2 className="text-lg font-semibold">State操作</h2>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="flex flex-col text-sm font-medium text-slate-800" htmlFor="name-input">
              名前入力（stateを更新）
              <input
                id="name-input"
                className="mt-1 rounded border border-slate-300 px-3 py-2 text-sm"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>

            <div className="rounded border border-slate-300 bg-slate-50 p-3 text-sm">
              <p>
                カウント値: <span className="font-semibold">{count}</span>
              </p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  className="rounded bg-slate-900 px-3 py-1.5 text-white hover:bg-slate-700"
                  onClick={() => setCount((previous) => previous + 1)}
                >
                  +1
                </button>
                <button
                  type="button"
                  className="rounded bg-slate-200 px-3 py-1.5 hover:bg-slate-300"
                  onClick={() => setCount((previous) => Math.max(previous - 1, 0))}
                >
                  -1（最小0）
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="mt-4 rounded border border-indigo-400 px-3 py-2 text-sm text-indigo-700 hover:bg-indigo-100"
            onClick={() => setIsHighlighted((previous) => !previous)}
          >
            Tailwindスタイル切り替え
          </button>
        </section>
      </div>
    </main>
  )
}

export default App
