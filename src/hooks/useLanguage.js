import { useEffect, useState } from 'react'

export function useLanguage() {
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'id')

  useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])

  const toggle = () => setLanguage((l) => (l === 'id' ? 'en' : 'id'))

  return { language, toggle }
}
