import type { InputHTMLAttributes } from "react"
import './text-input.css'

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export function TextInput({ label, ...props }: TextInputProps) {
  return (
    <label className="text-input">
      <span className="text-input__label">{label}</span>
      <input className="text-input__field" {...props} />
    </label>
  )
}