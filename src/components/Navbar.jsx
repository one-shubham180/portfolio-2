import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FolderKanban, Code2, BriefcaseBusiness, ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import ThemeToggle from './ThemeToggle'

export default function Navbar({ activeSection, theme, onChangeTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('no-scroll')
      document.documentElement.classList.add('no-scroll')
    } else {
      document.body.classList.remove('no-scroll')
      document.documentElement.classList.remove('no-scroll')
    }
    return () => {
      document.body.classList.remove('no-scroll')
      document.documentElement.classList.remove('no-scroll')
    }
  }, [menuOpen])

  const navItems = [
    { label: 'Work', href: '#work', icon: FolderKanban },
    { label: 'Skills', href: '#skills', icon: Code2 },
    { label: 'Experience', href: '#experience', icon: BriefcaseBusiness },
  ]

  return (
    <header className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`}>
      <nav className="navbar-glass" aria-label="Primary Navigation">
        {/* Minimal Logo Mark */}
        <a href="#top" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          SP
        </a>

        {/* Desktop Nav Items */}
        <ul className="navbar-links">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace('#', '')
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="nav-active-indicator" />}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Desktop Actions — Theme + Single CTA */}
        <div className="navbar-actions">
          {onChangeTheme && <ThemeToggle theme={theme} onChangeTheme={onChangeTheme} />}
          <a href="#contact" className="btn-nav-outline">
            <span>Hire Me</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Navigation Menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="mobile-drawer-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="mobile-drawer-header">
              <span className="mobile-drawer-title">Navigation</span>
              <button
                type="button"
                className="mobile-close-btn"
                onClick={() => setMenuOpen(false)}
              >
                <X size={20} />
              </button>
            </div>
            <ul className="mobile-links">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.label}>
                    <a href={item.href} className="mobile-link-item" onClick={() => setMenuOpen(false)}>
                      <div className="mobile-link-icon">
                        <Icon size={18} />
                      </div>
                      <span>{item.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
            <div className="mobile-drawer-footer">
              {onChangeTheme && <ThemeToggle theme={theme} onChangeTheme={onChangeTheme} isMobile={true} />}
              <a
                href={`/Shubham_Patel_Resume.pdf?v=${Date.now()}`}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary-full"
                onClick={() => setMenuOpen(false)}
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                className="btn-primary-full"
                onClick={() => setMenuOpen(false)}
              >
                <span>Hire Me</span>
                <ArrowUpRight size={16} />
              </a>
              <div className="mobile-socials">
                <a href="https://github.com/shubham-s-patel" target="_blank" rel="noreferrer" className="mobile-social-icon" aria-label="GitHub">
                  <FaGithub size={20} />
                </a>
                <a href="https://www.linkedin.com/in/shubham-patel-swe/" target="_blank" rel="noreferrer" className="mobile-social-icon" aria-label="LinkedIn">
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
