import { useMemo, useState } from 'react'

type ProfileCardProps = {
  name: string
  role: string
  target: string
}

function ProfileCard({ name, role, target }: ProfileCardProps) {
  return (
    <section className="rounded-xl border border-slate-300 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Props preview</h2>
      <p className="mt-2 text-sm text-slate-700">
        Name: <span className="font-medium">{name}</span>
      </p>
      <p className="text-sm text-slate-700">
        Role: <span className="font-medium">{role}</span>
      </p>
      <p className="text-sm text-slate-700">
        Goal: <span className="font-medium">{target}</span>
      </p>
    </section>
  )
}

function App() {
  const [name, setName] = useState('New Engineer')
  const [count, setCount] = useState(0)
  const [isHighlighted, setIsHighlighted] = useState(false)

  const title = useMemo(() => `${name}'s React + TypeScript sandbox`, [name])

  const panelClassName = isHighlighted
    ? 'rounded-2xl border border-indigo-300 bg-indigo-50 p-5 transition'
    : 'rounded-2xl border border-slate-300 bg-white p-5 transition'

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">
      <div className="mx-auto grid w-full max-w-3xl gap-6">
        <header>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-2 text-sm text-slate-700">
            Edit <code className="rounded bg-slate-200 px-1 py-0.5">src/App.tsx</code> and save to
            check Hot Module Replacement.
          </p>
        </header>

        <ProfileCard
          name={name}
          role="React + TypeScript learner"
          target="Build product features with confidence"
        />

        <section className={panelClassName}>
          <h2 className="text-lg font-semibold">State controls</h2>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="flex flex-col text-sm font-medium text-slate-800" htmlFor="name-input">
              Name input (updates state)
              <input
                id="name-input"
                className="mt-1 rounded border border-slate-300 px-3 py-2 text-sm"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>

            <div className="rounded border border-slate-300 bg-slate-50 p-3 text-sm">
              <p>
                Counter value: <span className="font-semibold">{count}</span>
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
                  -1 (min 0)
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="mt-4 rounded border border-indigo-400 px-3 py-2 text-sm text-indigo-700 hover:bg-indigo-100"
            onClick={() => setIsHighlighted((previous) => !previous)}
          >
            Toggle Tailwind style
          </button>
        </section>
      </div>
    </main>
  )
}

export default App
