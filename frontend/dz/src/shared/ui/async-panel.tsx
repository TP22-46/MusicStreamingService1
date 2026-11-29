import type { ReactNode } from 'react'
import { Button } from './button'

export type AsyncView<T> =
  | { status: 'idle' | 'loading' | 'empty' | 'error'; message?: string }
  | { status: 'ready'; data: T }

type AsyncPanelProps<T> = {
  view: AsyncView<T>
  children: (data: T) => ReactNode
  onRetry?: () => void
}

export function Spinner() {
  return <span className="spinner" aria-hidden="true" />
}

export function AsyncPanel<T>({ view, children, onRetry }: AsyncPanelProps<T>) {
  if (view.status === 'ready') return children(view.data)

  if (view.status === 'loading') {
    return <p className="feedback" role="status"><Spinner />{view.message ?? 'Загружаем…'}</p>
  }

  if (view.status === 'error') {
    return (
      <div className="feedback feedback--error" role="alert">
        <p>{view.message ?? 'Не удалось загрузить данные.'}</p>
        {onRetry && <Button variant="secondary" onClick={onRetry}>Повторить</Button>}
      </div>
    )
  }

  return <p className="feedback">{view.message ?? 'Записей нет.'}</p>
}
