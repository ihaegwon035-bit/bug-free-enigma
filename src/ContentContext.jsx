import { createContext, useContext, useEffect, useState } from 'react'
import { loadContent } from './content'

const ContentContext = createContext(loadContent())

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => loadContent())

  useEffect(() => {
    const sync = () => setContent(loadContent())
    window.addEventListener('boxkakao-content-updated', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('boxkakao-content-updated', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>
}

export function useContent() {
  return useContext(ContentContext)
}
