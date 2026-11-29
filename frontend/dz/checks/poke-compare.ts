import type { BaseQueryFn, FetchArgs } from '@reduxjs/toolkit/query'

type DemoError = { status: number; data: string }

const examples = new Map([
  ['1', { id: 1, name: 'bulbasaur', type: 'grass', hp: 35 }],
  ['4', { id: 4, name: 'charmander', type: 'fire', hp: 45 }],
  ['25', { id: 25, name: 'pikachu', type: 'electric', hp: 50 }],
])
let failedOnce = false

export const compareDemoBaseQuery: BaseQueryFn<string | FetchArgs, unknown, DemoError> =
  async args => {
    const url = typeof args === 'string' ? args : args.url
    const key = url.split('/').filter(Boolean).at(-1)
    const entry = key && examples.get(key)

    if (!entry) return { error: { status: 404, data: 'Нет в тестовом наборе' } }
    if (key === '25' && !failedOnce) {
      failedOnce = true
      return { error: { status: 500, data: 'Тестовый сбой первой загрузки' } }
    }

    return {
      data: {
        id: entry.id,
        name: entry.name,
        types: [{ slot: 1, type: { name: entry.type } }],
        stats: [{ base_stat: entry.hp, stat: { name: 'hp' } }],
      },
    }
  }
