import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import { TopBar } from './components/Hero'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import DocumentsPage from './pages/DocumentsPage'
import FormulesPage from './pages/FormulesPage'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import NewsPage from './pages/NewsPage'

/* Remonte en haut à chaque changement de page, ou défile jusqu'à l'ancre (/#services). */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) return el.scrollIntoView({ behavior: 'smooth' })
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <TopBar />
      <main className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/a-propos" element={<AboutPage />} />
          <Route path="/formules" element={<FormulesPage />} />
          <Route path="/actualites" element={<NewsPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/emplois" element={<Jobs />} />
        </Routes>
        <Footer />
      </main>
    </BrowserRouter>
  )
}
