import { useState, useEffect } from 'react'
import { FolderKanban, Code2, BriefcaseBusiness, Mail, ArrowUpRight, Download, Menu, X, Sparkles } from 'lucide-react'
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

  const navItems = [
    { label: 'Work', href: '#work', icon: FolderKanban },
    { label: 'Sandbox', href: '#sandbox', icon: Sparkles },
    { label: 'Skills', href: '#skills', icon: Code2 },
    { label: 'Experience', href: '#experience', icon: BriefcaseBusiness },
    { label: 'Contact', href: '#contact', icon: Mail },
  ]

  return (
    <header className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`}>
      <nav className="navbar-glass" aria-label="Primary Navigation">
        {/* Brand */}
        <a href="#top" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          <div className="brand-avatar-container">
            <img src="/shubham.jpeg" alt="Shubham Patel" className="brand-avatar-img" />
            <span className="brand-status-pulse" title="Online & Available for High-Impact Delivery" />
          </div>
          <div className="brand-info">
            <span className="brand-name">Shubham Patel</span>
            <span className="brand-role">Senior .NET & SQL Engineer</span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <ul className="navbar-links">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.href.replace('#', '')
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <Icon size={16} className="nav-item-icon" />
                  <span>{item.label}</span>
                  {isActive && <span className="nav-active-indicator" />}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Desktop Actions */}
        <div className="navbar-actions">
          {onChangeTheme && <ThemeToggle theme={theme} onChangeTheme={onChangeTheme} />}
          <a
            href="https://github.com/shubham-s-patel"
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label="GitHub Profile"
            title="GitHub Profile"
          >
            <FaGithub size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/shubham-patel-swe/"
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label="LinkedIn Profile"
            title="LinkedIn Profile"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href="/Shubham_Patel_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary-sm"
          >
            <Download size={15} />
            <span>Resume</span>
          </a>
          <a href="#contact" className="btn-primary-sm glowing-btn">
            <span>Hire Me</span>
            <ArrowUpRight size={16} />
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
      {menuOpen && (
        <div className="mobile-drawer animate-slide-down">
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
              href="/Shubham_Patel_Resume.pdf"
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
              className="btn-primary-full glowing-btn"
              onClick={() => setMenuOpen(false)}
            >
              <span>Scope Your Project</span>
              <ArrowUpRight size={16} />
            </a>
            <div className="mobile-socials">
              <a href="https://github.com/shubham-s-patel" target="_blank" rel="noreferrer" className="mobile-social-icon">
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/shubham-patel-swe/" target="_blank" rel="noreferrer" className="mobile-social-icon">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
