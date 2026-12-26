import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { resume, sections } from '../content'
import Icon from './Icon'

const useActiveSection = () => {
  const [active, setActive] = useState('home')
  useEffect(() => {
    // A section is active while it crosses a thin line just above the middle of the screen
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-40% 0px -59% 0px' },
    )
    sections.forEach(([id]) => observer.observe(document.getElementById(id)))
    return () => observer.disconnect()
  }, [])
  return active
}

const Nav = ({ theme, onTheme }) => {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const list = useRef(null)
  const toggle = useRef(null)
  const [mark, setMark] = useState({ x: 0, width: 0 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => {
      const link = list.current.querySelector('[aria-current]')
      setMark({ x: link.offsetLeft, width: link.offsetWidth })
    })
    observer.observe(list.current)
    return () => observer.disconnect()
  }, [active])

  useEffect(() => {
    if (!open) return
    const onKey = event => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="nav" data-solid={scrolled || open}>
      <div className="nav-inner">
        <a className="brand" href="#home">Yash Jaiswal</a>
        <nav id="site-nav" aria-label="Main" data-open={open}>
          <ul ref={list}>
            <li className="nav-mark" aria-hidden="true" style={{ width: mark.width, transform: `translateX(${mark.x}px)` }} />
            {sections.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-end">
          <button className="theme" type="button" aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} title={theme === 'light' ? 'Dark mode' : 'Light mode'} onClick={onTheme}>
            <Icon name={theme === 'light' ? 'moon' : 'sun'} />
          </button>
          <a className="button small" href={resume} target="_blank" rel="noreferrer">Resume</a>
        </div>
        <button ref={toggle} className="nav-toggle" type="button" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}

export default Nav
