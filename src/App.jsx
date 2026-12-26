import { useCallback, useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Projects from './components/Projects.jsx'
import Resume from './components/Resume.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import QuestionModal from './components/QuestionModal.jsx'
import Toast from './components/Toast.jsx'
import Loader from './components/Loader.jsx'
import DotsCanvas from './components/DotsCanvas.jsx'
import useScrollAnimate from './hooks/useScrollAnimate.js'
import useTheme from './hooks/useTheme.js'

export default function App() {
  const [loaderHidden, setLoaderHidden] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' })
  const { theme, toggleTheme } = useTheme()
  const toastTimerRef = useRef(null)

  // brief intro transition without blocking LCP for over a second
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setLoaderHidden(true)
      return
    }
    const timer = setTimeout(() => setLoaderHidden(true), 250)
    return () => clearTimeout(timer)
  }, [])

  // reveal .reveal elements as they scroll into view
  useScrollAnimate([loaderHidden])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', modalOpen)
    return () => document.body.classList.remove('no-scroll')
  }, [modalOpen])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const showToast = useCallback((message, type = 'success', duration = 3000) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToast({ visible: true, message, type })
    toastTimerRef.current = setTimeout(() => {
      setToast((t) => ({ ...t, visible: false }))
      toastTimerRef.current = null
    }, duration)
  }, [])

  const handleCopy = (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(`Copied: "${text}"`, 'info', 2000))
        .catch((err) => {
          console.error('Clipboard write failed:', err)
          showToast('Failed to copy', 'error')
        })
    } else {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.focus()
      textarea.select()
      try {
        document.execCommand('copy')
        showToast(`Copied: "${text}"`, 'info', 2000)
      } catch (err) {
        console.error('Fallback copy failed:', err)
        showToast('Failed to copy', 'error')
      }
      document.body.removeChild(textarea)
    }
  }

  return (
    <>
      <DotsCanvas theme={theme} />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Services />
      <Projects onCopy={handleCopy} />
      <Resume />
      <Contact onOpenModal={() => setModalOpen(true)} />
      <Footer />

      <QuestionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSent={(msg) => showToast(msg, 'success')}
        onError={(err) => showToast(err, 'error')}
      />

      <Toast
        message={toast.message}
        type={toast.type}
        visible={toast.visible}
        onClose={() => setToast((t) => ({ ...t, visible: false }))}
      />

      <Loader hidden={loaderHidden} />
    </>
  )
}
