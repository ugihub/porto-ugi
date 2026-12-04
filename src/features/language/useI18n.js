import { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { t as translate } from './i18nUtils.js'

export const useI18n = () => {
  const locale = useSelector((state) => state.language.locale)
  const t = useCallback((keyPath, params) => translate(locale, keyPath, params), [locale])
  return { locale, t }
}
