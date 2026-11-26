import type { ButtonHTMLAttributes } from "react"
import './button.css'

type ButtonVariant = 'primary' | 'danger' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
}

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
    return <button className={`btn btn--${variant} ${className}`} {...props} />
}

