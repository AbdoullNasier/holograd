export type ThemeId = 'royal' | 'pink' | 'blue' | 'cosmic'

export interface ExperienceData {
  v: 1
  name: string
  degree: string
  institution: string
  year: string
  message: string
  nickname: string
  theme: ThemeId
}
