import type { BaseQueryFn, FetchArgs } from '@reduxjs/toolkit/query'

type DemoPokemon = { id: number; name: string; types: []; stats: [] }
type DemoError = { status: number; data: string }
type DemoResult = { data: DemoPokemon } | { error: DemoError }

function deferred() {
  let resolve!: (result: DemoResult) => void
  const promise = new Promise<DemoResult>(done => {
    resolve = done
  })
  return { promise, resolve }
}

const a = deferred()
const b = deferred()

export const demoBaseQuery: BaseQueryFn<string | FetchArgs, unknown, DemoError> =
  async args => {
    const url = typeof args === 'string' ? args : args.url
    const key = url.split('/').filter(Boolean).at(-1)

    if (key === 'bulbasaur') return a.promise
    if (key === 'pikachu') return b.promise
    return { error: { status: 404, data: 'Не найдено в тестовом наборе' } }
  }

export function finishB() {
  b.resolve({ data: { id: 25, name: 'pikachu', types: [], stats: [] } })
}

export function finishA(fail = false) {
  if (fail) {
    a.resolve({ error: { status: 500, data: 'Тестовый сбой A' } })
  } else {
    a.resolve({ data: { id: 1, name: 'bulbasaur', types: [], stats: [] } })
  }
}