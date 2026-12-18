import { createContext, useContext } from 'react'
export type Language = 'fr' | 'en'
export const LanguageContext = createContext<{
  lang: Language
  toggle: () => void
}>({ lang: 'fr', toggle: () => {} })
export function useLanguage() {
  const { lang, toggle } = useContext(LanguageContext)
  return {
    lang,
    toggle,
    t: (fr: string, en: string) => (lang === 'fr' ? fr : en),
  }
}
export function preferredLanguage(): Language {
  try {
    return localStorage.getItem('language') === 'en' ? 'en' : 'fr'
  } catch {
    return 'fr'
  }
}
