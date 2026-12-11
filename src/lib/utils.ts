import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** CMS placeholder values that must never be shown as a real grade or attribute. */
const PLACEHOLDER_VALUE = /^(not supplied|n\/?a|unknown|pending|documentation pending verification|—|-|null|undefined)$/i

/** Return a trimmed value only when the CMS actually supplied one. */
export function suppliedValue(value?: string | null): string | null {
  const clean = (value ?? '').trim()
  return clean && !PLACEHOLDER_VALUE.test(clean) ? clean : null
}
