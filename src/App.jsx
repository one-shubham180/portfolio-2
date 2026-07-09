import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import InteractiveSandbox from './components/InteractiveSandbox'
import ProjectsSection from './components/ProjectsSection'
import ArchitectureModal from './components/ArchitectureModal'
import SkillsSection from './components/SkillsSection'
import ExperienceTimeline from './components/ExperienceTimeline'
import EstimatorAndContact from './components/EstimatorAndContact'

const profile = {
  name: 'Shubham Patel',
  role: 'Full-Stack .NET Developer with 3+ Years Experience',
  location: 'Lucknow, UP, India',
  email: 'shubham.patel.swe@gmail.com',
  phone: '+91 7307377298',
  linkedin: 'https://www.linkedin.com/in/shubham-patel-swe/',
  github: 'https://github.com/shubham-s-patel',
  resume: '/Shubham_Patel_Resume.pdf',
}

const metrics = [
  { value: '1,000,000+', label: 'National Users Served' },
  { value: '8+', label: 'Enterprise Apps Deployed' },
  { value: '40%', label: 'Query Latency Cut' },
  { value: '99.9%', label: 'Peak Production Uptime' },
]

const skills = [
  {
    title: 'Backend Core',
    items: ['ASP.NET Core 8', 'ASP.NET MVC', 'C#', 'RESTful APIs', 'JWT / OAuth 2.0', 'ADO.NET', 'LINQ'],
  },
  {
    title: 'Database Engine',
    items: ['SQL Server 2022', 'Stored Procedures', 'Query Optimization', 'Schema Design', 'Covering Indexing', 'In-Memory Caching'],
  },
  {
    title: 'Frontend UI',
    items: ['React', 'Angular', 'TypeScript', 'JavaScript', 'Razor Pages', 'Responsive UI Architecture'],
  },
  {
    title: 'Systems & DevOps',
    items: ['Layered Domain Architecture', 'System Design', 'Docker', 'Git / GitHub', 'Postman Automation', 'Production Debugging'],
  },
]

const projects = [
  {
    title: 'SGFI',
    subtitle: 'School Games Federation of India National Portal',
    summary:
      'National sports management platform for event scheduling, host allocation, results tracking, secure registration, and certificate distribution.',
    impact: [
      '60,000+ players managed annually across 36 state federations',
      'Aadhaar, DigiLocker, and encrypted payment gateway integrations',
      '100,000+ record relational datasets optimized with covering indexes and caching',
    ],
    stack: ['.NET Core', 'SQL Server', 'REST APIs', 'Redis Caching'],
  },
  {
    title: 'Veerangana Portal',
    subtitle: 'State-Wide Women Empowerment & Teacher Training Platform',
    summary:
      'State-wide training platform with teacher allocation, multi-phase evaluation, GPS geo-fenced attendance, payment automation, and media workflows.',
    impact: [
      '4–5 hours/week manual district work automated via SQL background jobs',
      'District-wide training workflows and multi-phase evaluation logic',
      'YouTube Media API and secure video evidence uploads integrated',
    ],
    stack: ['ASP.NET MVC', 'GPS APIs', 'SQL Server', 'YouTube API'],
  },
  {
    title: 'PrernaUP',
    subtitle: 'High-Concurrency FLN Teacher Training Program',
    summary:
      'High-concurrency teacher training infrastructure with assessment logic, validation rules, and real-time district/block reporting.',
    impact: [
      '99.9% uptime maintained during peak state-wide evaluation windows',
      'Load-balanced multi-node infrastructure supported',
      'Real-time aggregated reporting from large relational data using indexed views',
    ],
    stack: ['.NET Core', 'SQL Server', 'Real-time Reports', 'Data Validation'],
  },
]

const services = [
  'Full-stack enterprise web application development',
  'ASP.NET Core / MVC legacy application modernization',
  'SQL Server query performance tuning and deadlock resolution',
  'Third-party API integrations (Aadhaar, DigiLocker, Gateways, GPS)',
]

export default function App() {
  const [activeSection, setActiveSection] = useState('top')
  const [selectedProjectForModal, setSelectedProjectForModal] = useState(null)
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme-preference') || 'system'
    }
    return 'system'
  })

  // Apply theme to document and sync with OS system preference when needed
  useEffect(() => {
    const applyTheme = (pref) => {
      const root = document.documentElement
      let effectiveTheme = pref
      if (pref === 'system') {
        const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        effectiveTheme = isDark ? 'dark' : 'light'
      }
      if (effectiveTheme === 'light') {
        root.setAttribute('data-theme', 'light')
      } else {
        root.removeAttribute('data-theme')
      }
    }

    applyTheme(theme)
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme-preference', theme)
    }

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      const handleChange = () => applyTheme('system')
      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    }
  }, [theme])

  // Track active scroll section for dynamic navbar highlight
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['top', 'work', 'sandbox', 'skills', 'experience', 'contact']
      const scrollPos = window.scrollY + 200
      for (const sec of sections) {
        const el = document.getElementById(sec)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sec)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app-cyber-shell">
      {/* Glassmorphic Navigation */}
      <Navbar activeSection={activeSection} profile={profile} theme={theme} onChangeTheme={setTheme} />

      {/* Main Content Sections */}
      <main className="main-content">
        <HeroSection profile={profile} metrics={metrics} />
        
        <InteractiveSandbox />

        <ProjectsSection
          projects={projects}
          onSelectProject={(project) => setSelectedProjectForModal(project)}
        />

        <SkillsSection skills={skills} />

        <ExperienceTimeline services={services} />

        <EstimatorAndContact profile={profile} />
      </main>

      {/* Interactive Architecture Blueprint Modal */}
      {selectedProjectForModal && (
        <ArchitectureModal
          project={selectedProjectForModal}
          onClose={() => setSelectedProjectForModal(null)}
        />
      )}
    </div>
  )
}
