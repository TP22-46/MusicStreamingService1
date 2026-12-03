import { useId } from 'react'

function FormField({ error }: { error?: string }) {
  const baseId = useId()
  const inputId = `${baseId}-input`
  const hintId = `${baseId}-hint`
  const errorId = `${baseId}-error`

  return <>
    <label htmlFor={inputId}>Имя</label>
    <input
      id={inputId}
      aria-describedby={error ? errorId : hintId}
      aria-invalid={Boolean(error)}
    />
    <p id={error ? errorId : hintId}>
      {error ?? 'Введите имя участника'}
    </p>
  </>
}

export default function App() {
  return <>
    <form><h2>Гость</h2><FormField /></form>
    <form><h2>Организатор</h2><FormField error="Имя обязательно" /></form>
  </>
}