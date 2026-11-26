import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import { TopBar } from './components/Hero'
import AboutPage from './pages/AboutPage'
import ArticlePage from './pages/ArticlePage'
import ContactPage from './pages/ContactPage'
import DocumentsPage from './pages/DocumentsPage'
import FormulesPage from './pages/FormulesPage'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import NewsPage from './pages/NewsPage'
import NotFound from './pages/NotFound'

/* Remonte en haut à chaque changement de page, ou défile jusqu'à l'ancre (/#services). */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    // nouvelle page : on arrive directement en haut, sans défilement animé
    window.scrollTo({ top: 0, behavior: 'instant' })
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
          <Route path="/actualites/:slug" element={<ArticlePage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/emplois" element={<Jobs />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </main>
    </BrowserRouter>
  )
}
