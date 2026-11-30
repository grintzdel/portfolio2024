export const ThemePreference = {
  SYSTEM: 'system',
  LIGHT: 'light',
  DARK: 'dark',
} as const

export type ThemePreference = (typeof ThemePreference)[keyof typeof ThemePreference]

const STORAGE_KEY = 'theme'
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')

const isPreference = (value: unknown): value is ThemePreference =>
  Object.values(ThemePreference).includes(value as ThemePreference)

export const getThemePreference = (): ThemePreference => {
  const stored = localStorage.getItem(STORAGE_KEY)
  return isPreference(stored) ? stored : ThemePreference.SYSTEM
}

const apply = (preference: ThemePreference) => {
  const resolved = preference === ThemePreference.SYSTEM ? (darkQuery.matches ? 'dark' : 'light') : preference
  document.documentElement.dataset['theme'] = resolved
  document.querySelectorAll<HTMLButtonElement>('[data-theme-option]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset['themeOption'] === preference))
  })
}

export const setThemePreference = (preference: ThemePreference) => {
  localStorage.setItem(STORAGE_KEY, preference)
  apply(preference)
}

export const initTheme = () => {
  apply(getThemePreference())
  darkQuery.addEventListener('change', () => {
    if (getThemePreference() === ThemePreference.SYSTEM) apply(ThemePreference.SYSTEM)
  })
  document.querySelectorAll<HTMLButtonElement>('[data-theme-option]').forEach((button) => {
    button.addEventListener('click', () => {
      const option = button.dataset['themeOption']
      if (isPreference(option)) setThemePreference(option)
    })
  })
}
