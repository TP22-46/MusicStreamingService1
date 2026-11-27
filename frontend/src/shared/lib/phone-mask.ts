export const PHONE_LENGTH = '+7 (999) 123-45-67'.length

const DIGITS_COUNT = 11

function onlyDigits(value: string): string {
  return value.replace(/\D/g, '')
}

export function formatPhone(value: string): string {
  let digits = onlyDigits(value)

  if (digits === '') return ''

  if (digits.startsWith('8')) {
    digits = '7' + digits.slice(1)
  }

  if (!digits.startsWith('7')) {
    digits = '7' + digits
  }

  digits = digits.slice(0, DIGITS_COUNT)

  let result = '+7'
  if (digits.length > 1) result += ` (${digits.slice(1, 4)}`
  if (digits.length > 4) result += `) ${digits.slice(4, 7)}`
  if (digits.length > 7) result += `-${digits.slice(7, 9)}`
  if (digits.length > 9) result += `-${digits.slice(9, 11)}`
  return result
}

export function isPhoneComplete(phone: string): boolean {
  return phone.length === PHONE_LENGTH
}