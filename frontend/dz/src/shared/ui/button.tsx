import type { ComponentPropsWithoutRef } from 'react'

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: 'primary' | 'secondary'
}

export function Button({
  variant = 'primary', type = 'button', className = '', ...props
}: ButtonProps) {
  return <button className={'button button--' + variant + ' ' + className} type={type} {...props} />
}
