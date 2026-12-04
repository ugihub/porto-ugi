import { createSlice } from '@reduxjs/toolkit'

export const SUPPORTED_LOCALES = ['en', 'id']
export const DEFAULT_LOCALE = 'en'
export const LANGUAGE_STORAGE_KEY = 'portfolio-language'

export const normalizeLocale = (value) => {
  if (typeof value !== 'string') return DEFAULT_LOCALE
  const normalized = value.trim().toLowerCase()
  return SUPPORTED_LOCALES.includes(normalized) ? normalized : DEFAULT_LOCALE
}

export const getInitialLocale = (storage = typeof localStorage !== 'undefined' ? localStorage : null) => {
  try {
    const saved = storage?.getItem?.(LANGUAGE_STORAGE_KEY)
    return normalizeLocale(saved)
  } catch {
    return DEFAULT_LOCALE
  }
}

const languageSlice = createSlice({
  name: 'language',
  initialState: {
    locale: getInitialLocale()
  },
  reducers: {
    setLocale(state, action) {
      state.locale = normalizeLocale(action.payload)
    },
    toggleLocale(state) {
      state.locale = state.locale === 'en' ? 'id' : 'en'
    }
  }
})

export const { setLocale, toggleLocale } = languageSlice.actions
export default languageSlice.reducer
