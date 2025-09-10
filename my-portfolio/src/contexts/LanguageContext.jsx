import { createContext, useContext, useEffect, useMemo, useState } from 'react'


const LanguageContext = createContext()
export const useLang = () => useContext(LanguageContext)


export function LanguageProvider({ children }) {
const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'fr')
useEffect(() => { localStorage.setItem('lang', lang) }, [lang])
const toggleLang = () => setLang((l) => (l === 'fr' ? 'en' : 'fr'))
const value = useMemo(() => ({ lang, toggleLang }), [lang])
return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}