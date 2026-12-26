import { useEffect, useState } from 'react'
import Nav from './Components/Nav'
import Hero from './Components/Hero'
import About from './Components/About'
import Experience from './Components/Experience'
import Projects from './Components/Projects'
import Skills from './Components/Skills'
import Contact from './Components/Contact'

const App = () => {
  // index.html applies a saved choice before the first paint
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)

  const switchTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    const root = document.documentElement
    root.dataset.switching = ''
    root.dataset.theme = next
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(root).getPropertyValue('--bg').trim()
    setTimeout(() => delete root.dataset.switching, 60)
    try { localStorage.setItem('theme', next) } catch { /* storage blocked: the choice lasts for this visit */ }
    setTheme(next)
  }

  // Each [data-reveal] element fades in the first time it is seen
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.dataset.reveal = 'in'
      observer.unobserve(entry.target)
    }), { rootMargin: '0px 0px -8% 0px' })
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav theme={theme} onTheme={switchTheme} />
      <main id="main">
        <Hero theme={theme} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  )
}

export default App
