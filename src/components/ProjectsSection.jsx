import { useState } from 'react'
import { FolderKanban, CheckCircle2, Code2, ArrowUpRight, Layers, Eye, ShieldCheck, Database, Server, ExternalLink } from 'lucide-react'

export default function ProjectsSection({ projects, onSelectProject }) {
  const [filter, setFilter] = useState('ALL')

  const categories = [
    { id: 'ALL', label: 'All Platforms (3)' },
    { id: 'DOTNET', label: '.NET Core & MVC' },
    { id: 'SQL', label: 'SQL Heavy & Reporting' },
    { id: 'INTEGRATIONS', label: 'Aadhaar / Payment Integrations' },
  ]

  const filteredProjects = projects.filter((p) => {
    if (filter === 'ALL') return true
    if (filter === 'DOTNET') return p.stack.some((s) => s.includes('.NET') || s.includes('MVC'))
    if (filter === 'SQL') return p.stack.some((s) => s.includes('SQL') || s.includes('Caching') || s.includes('Reports'))
    if (filter === 'INTEGRATIONS') return p.impact.some((i) => i.toLowerCase().includes('aadhaar') || i.toLowerCase().includes('payment') || i.toLowerCase().includes('youtube') || i.toLowerCase().includes('gps'))
    return true
  })

  return (
    <section className="projects-section" id="work">
      <div className="section-container">
        <div className="section-heading-split">
          <div>
            <div className="section-badge badge-purple">
              <FolderKanban size={14} />
              <span>Selected Work // National Impact</span>
            </div>
            <h2 className="section-title">
              Government Platforms with <span className="text-gradient-purple">Measurable Outcomes</span>
            </h2>
            <p className="section-subtitle">
              Engineered at Technosys Services for national and state-level governance programs. Built to handle concurrency, rigorous security audits, and relational datasets exceeding 100,000+ records.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="project-filter-pills">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill-btn ${filter === cat.id ? 'active' : ''}`}
                onClick={() => setFilter(cat.id)}
              >
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <article className="project-glass-card" key={project.title}>
              {/* Card Header Topline */}
              <div className="project-card-header">
                <div className="project-tag-pill">
                  <Code2 size={15} />
                  <span>{project.title}</span>
                </div>
                <span className="project-scale-badge">
                  {project.title === 'SGFI' && '🟢 60K+ Annual Players'}
                  {project.title === 'Veerangana Portal' && '🟢 State-Wide Deployment'}
                  {project.title === 'PrernaUP' && '🟢 99.9% Peak Uptime'}
                </span>
              </div>

              {/* Title & Summary */}
              <h3 className="project-title">{project.subtitle}</h3>
              <p className="project-summary">{project.summary}</p>

              {/* Key Quantifiable Impact List */}
              <div className="project-impact-wrapper">
                <span className="impact-header-lbl">Engineering Outcomes:</span>
                <ul className="impact-checklist">
                  {project.impact.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} className="text-green flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack Tags */}
              <div className="project-stack-row">
                {project.stack.map((tag) => (
                  <span className="stack-badge" key={tag}>
                    {tag === 'SQL Server' || tag === 'SQL' ? <Database size={12} className="text-cyan" /> : null}
                    {tag.includes('.NET') ? <Server size={12} className="text-purple" /> : null}
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              {/* Card Footer Actions */}
              <div className="project-card-actions">
                <button
                  type="button"
                  className="btn-inspect-architecture"
                  onClick={() => onSelectProject(project)}
                >
                  <Layers size={16} />
                  <span>Inspect Architecture Blueprint</span>
                  <Eye size={15} className="arrow-icon" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
