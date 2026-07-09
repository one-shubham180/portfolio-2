import { ArrowUpRight, Download, Terminal, ShieldCheck, Cpu, Database, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import heroImage from '../assets/hero.png'

export default function HeroSection({ profile, metrics }) {
  return (
    <section className="hero-cyber-section" id="top">
      {/* Background Ambient Glows */}
      <div className="hero-glow-orb orb-primary" />
      <div className="hero-glow-orb orb-secondary" />
      <div className="hero-grid-overlay" />

      <div className="section-container hero-container-split">
        {/* Left Side: Dynamic Copy & CTAs */}
        <div className="hero-copy-column">
          <div className="hero-status-pill">
            <span className="live-dot" />
            <span className="pill-text">AVAILABLE FOR FULL-TIME & HIGH-IMPACT FREELANCE BUILDS</span>
          </div>

          <h1 className="hero-main-title">
            Shubham <span className="text-gradient-cyan">Patel</span>
          </h1>

          <div className="hero-role-wrapper">
            <span className="role-badge">Full-Stack .NET Developer</span>
            <span className="role-separator">//</span>
            <span className="role-sub">3+ Years Building Production Platforms</span>
          </div>

          <p className="hero-description">
            I engineer reliable, high-concurrency web applications for government and enterprise scale. Combining robust <strong>ASP.NET Core/MVC backends</strong>, hyper-optimized <strong>SQL Server databases</strong>, and responsive <strong>React/Angular frontends</strong> that survive real production traffic.
          </p>

          {/* Key Engineering Pillars Chips */}
          <div className="hero-pillar-chips">
            <span className="pillar-chip">
              <Database size={15} className="text-cyan" />
              <span>SQL Query Tuning (-40% Latency)</span>
            </span>
            <span className="pillar-chip">
              <Cpu size={15} className="text-purple" />
              <span>1M+ Active National Users</span>
            </span>
            <span className="pillar-chip">
              <ShieldCheck size={15} className="text-green" />
              <span>Aadhaar & DigiLocker Integrations</span>
            </span>
          </div>

          {/* Action Buttons */}
          <div className="hero-cta-group">
            <a href="#sandbox" className="btn-primary-lg glowing-btn">
              <Sparkles size={18} />
              <span>Test My Architecture Live</span>
              <ArrowUpRight size={18} />
            </a>
            <a href="#work" className="btn-secondary-lg">
              <Terminal size={18} />
              <span>Explore Selected Work</span>
            </a>
          </div>

          {/* Quick Contact Strip */}
          <div className="hero-contact-strip">
            <a href={`mailto:${profile.email}`} className="contact-strip-link" title="Send Email">
              <Mail size={15} className="text-cyan" />
              <span>{profile.email}</span>
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="contact-strip-link" title="Call">
              <Phone size={15} className="text-green" />
              <span>{profile.phone}</span>
            </a>
            <span className="contact-strip-location">
              <MapPin size={15} className="text-purple" />
              <span>{profile.location}</span>
            </span>
          </div>
        </div>

        {/* Right Side: Futuristic Hologram / Card Preview */}
        <div className="hero-visual-column">
          <div className="hero-visual-card">
            <div className="card-top-header">
              <div className="card-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <span className="card-title-label">SYS_ENGINEER // PROFILE_OVERVIEW</span>
            </div>

            <div className="card-visual-body">
              <div className="profile-image-frame">
                <img src="/shubham.jpeg" alt="Shubham Patel" className="profile-hero-img" />
                <div className="frame-corner corner-tl" />
                <div className="frame-corner corner-tr" />
                <div className="frame-corner corner-bl" />
                <div className="frame-corner corner-br" />
              </div>

              <div className="card-stats-list">
                <div className="mini-stat">
                  <span className="mini-stat-label">Core Tech</span>
                  <strong className="mini-stat-val text-cyan">.NET Core 8 / SQL Server</strong>
                </div>
                <div className="mini-stat">
                  <span className="mini-stat-label">Current Role</span>
                  <strong className="mini-stat-val">Software Dev @ Technosys</strong>
                </div>
                <div className="mini-stat">
                  <span className="mini-stat-label">Latency Optimization</span>
                  <strong className="mini-stat-val text-green">-40% Average Cut</strong>
                </div>
              </div>
            </div>

            <div className="card-bottom-bar">
              <span className="live-status-txt">⚡ 99.9% Production Infrastructure Reliability</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Row Bottom Banner */}
      <div className="section-container">
        <div className="hero-metrics-grid">
          {metrics.map((m, idx) => (
            <div className="hero-metric-box" key={m.label}>
              <div className="metric-glow-bg" />
              <strong className="metric-num text-gradient-cyan">{m.value}</strong>
              <span className="metric-lbl">{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
