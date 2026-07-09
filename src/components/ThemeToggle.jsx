import { useState, useRef, useEffect } from 'react'
import { Sun, Moon, Laptop } from 'lucide-react'

export default function ThemeToggle({ theme, onChangeTheme, isMobile = false }) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [dropdownOpen])

  const options = [
    { id: 'system', label: 'System', icon: Laptop },
    { id: 'dark', label: 'Dark Mode', icon: Moon },
    { id: 'light', label: 'Light Mode', icon: Sun },
  ]

  if (isMobile) {
    return (
      <div className="mobile-theme-section">
        <span className="mobile-theme-title">Theme Preference</span>
        <div className="mobile-theme-switcher">
          {options.map((opt) => {
            const Icon = opt.icon
            const isActive = theme === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                className={`mobile-theme-btn ${isActive ? 'active' : ''}`}
                onClick={() => onChangeTheme(opt.id)}
              >
                <Icon size={16} />
                <span>{opt.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  // Desktop Dropdown
  const currentOption = options.find((o) => o.id === theme) || options[0]
  const CurrentIcon = currentOption.icon

  return (
    <div className="theme-dropdown-wrapper" ref={dropdownRef}>
      <button
        type="button"
        className="theme-toggle-btn"
        onClick={() => setDropdownOpen(!dropdownOpen)}
        aria-label={`Current Theme: ${currentOption.label}. Click to switch theme.`}
        title={`Theme: ${currentOption.label}`}
      >
        <CurrentIcon size={18} />
      </button>

      {dropdownOpen && (
        <div className="theme-dropdown-menu">
          {options.map((opt) => {
            const Icon = opt.icon
            const isActive = theme === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                className={`theme-menu-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  onChangeTheme(opt.id)
                  setDropdownOpen(false)
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Icon size={16} />
                  <span>{opt.label}</span>
                </div>
                {isActive && (
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: 'var(--neon-cyan)',
                      boxShadow: '0 0 8px var(--neon-cyan)',
                    }}
                  />
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
