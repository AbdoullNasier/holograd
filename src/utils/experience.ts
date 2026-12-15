import type { ExperienceData, ThemeId } from '../types'

export const FIELD_LIMITS = {
  name: 60,
  degree: 80,
  institution: 80,
  year: 4,
  message: 180,
  nickname: 30,
}

const themes: ThemeId[] = ['royal', 'pink', 'blue', 'cosmic']

export const defaultExperience: ExperienceData = {
  v: 1,
  name: 'Alex Morgan',
  degree: 'Bachelor of Science',
  institution: 'Westbridge University',
  year: '2026',
  message: 'May this achievement be the beginning of extraordinary things.',
  nickname: 'The Graduate',
  theme: 'royal',
}

export function validateExperience(value: ExperienceData): Record<string, string> {
  const errors: Record<string, string> = {}
  if (!value.name.trim()) errors.name = 'Enter the graduate’s full name.'
  if (!value.degree.trim()) errors.degree = 'Enter a degree or qualification.'
  if (!value.institution.trim()) errors.institution = 'Enter an institution name.'
  if (!/^\d{4}$/.test(value.year)) errors.year = 'Enter a valid four-digit year.'
  if (!value.message.trim()) errors.message = 'Enter a congratulations message.'

  Object.entries(FIELD_LIMITS).forEach(([field, limit]) => {
    const text = String((value as unknown as Record<string, unknown>)[field] ?? '')
    if (text.length > limit) errors[field] = `Maximum ${limit} characters.`
  })
  return errors
}

function toUrlBase64(value: string): string {
  const bytes = new TextEncoder().encode(value)
  let binary = ''
  bytes.forEach((byte) => { binary += String.fromCharCode(byte) })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}

function fromUrlBase64(value: string): string {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (value.length % 4)) % 4)
  const binary = atob(padded)
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function serializeExperience(value: ExperienceData): string {
  return toUrlBase64(JSON.stringify(value))
}

export function decodeExperience(encoded: string): ExperienceData | null {
  try {
    if (!encoded || encoded.length > 6000) return null
    const parsed = JSON.parse(fromUrlBase64(encoded)) as Partial<ExperienceData>
    if (parsed.v !== 1) return null
    if (typeof parsed.name !== 'string' || typeof parsed.degree !== 'string' ||
      typeof parsed.institution !== 'string' || typeof parsed.year !== 'string' ||
      typeof parsed.message !== 'string' || typeof parsed.nickname !== 'string' ||
      !themes.includes(parsed.theme as ThemeId)) return null

    const result: ExperienceData = {
      v: 1,
      name: parsed.name.slice(0, FIELD_LIMITS.name),
      degree: parsed.degree.slice(0, FIELD_LIMITS.degree),
      institution: parsed.institution.slice(0, FIELD_LIMITS.institution),
      year: parsed.year.slice(0, FIELD_LIMITS.year),
      message: parsed.message.slice(0, FIELD_LIMITS.message),
      nickname: parsed.nickname.slice(0, FIELD_LIMITS.nickname),
      theme: parsed.theme as ThemeId,
    }
    return Object.keys(validateExperience(result)).length ? null : result
  } catch {
    return null
  }
}

export function createExperienceUrl(value: ExperienceData, origin = window.location.origin): string {
  const encoded = serializeExperience(value)
  if (encoded.length > 6000) throw new Error('This graduation link is too long. Please shorten the personal message.')
  return `${origin}/g?data=${encoded}`
}
