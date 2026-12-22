import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Experiences from './components/Experiences.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import './App.css'

const sectionIds = ['home', 'about', 'experiences', 'projects', 'skills', 'contact']

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'light',
  )

  // Apply the theme to the page and remember it for next visit
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () =>
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))

  // On load/refresh, jump straight to the section saved in the URL
  // (kept up to date by the effect below) instead of letting the browser
  // restore an old scroll position.
  useEffect(() => {
    history.scrollRestoration = 'manual'
    const id = window.location.hash.slice(1)
    const el = id && document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'instant' })
  }, [])

  // Keep the URL in sync with the section being viewed, so a refresh
  // returns to wherever the user has scrolled, not the last link clicked.
  // replaceState updates the address without adding browser history entries.
  useEffect(() => {
    const url =
      activeSection === 'home'
        ? window.location.pathname + window.location.search
        : `#${activeSection}`
    history.replaceState(null, '', url)
  }, [activeSection])

  // Highlight the nav link for whichever section is currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-50% 0px -50% 0px' }, // a section is "active" when it crosses the middle of the screen
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  // Fade each section's content in the first time it scrolls into view.
  // Once a section has appeared it stops being watched, so the animation
  // only plays again after a page refresh.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 },
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main>
        <Home />
        <About />
        <Experiences />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer>
        © {new Date().getFullYear()} Rishabh Dubey
        | Version 1.2.0
      </footer>
    </>
  )
}

export default App
