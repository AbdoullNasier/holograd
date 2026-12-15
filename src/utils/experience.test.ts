import { describe, expect, it } from 'vitest'
import { createExperienceUrl, decodeExperience, defaultExperience, serializeExperience, validateExperience } from './experience'

describe('experience URL serialization', () => {
  it('round-trips UTF-8 personalization', () => {
    const value = { ...defaultExperience, name: 'Aïsha Élena', message: 'Gratulacje 祝贺 🎓' }
    expect(decodeExperience(serializeExperience(value))).toEqual(value)
  })
  it('rejects corrupted data', () => {
    expect(decodeExperience('not-valid-data')).toBeNull()
  })
  it('validates required fields and limits', () => {
    const errors = validateExperience({ ...defaultExperience, name: '', year: '26', message: '' })
    expect(errors.name).toBeTruthy()
    expect(errors.year).toBeTruthy()
    expect(errors.message).toBeTruthy()
  })
  it('creates a shareable base URL payload', () => {
    expect(createExperienceUrl(defaultExperience, 'https://example.com')).toMatch(/^https:\/\/example\.com\/g\?data=/)
  })
})
