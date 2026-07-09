import { useState } from 'react'
import { Mail, Phone, MapPin, Send, Copy, Check, Download, ArrowUp, Sparkles, Terminal, ShieldCheck } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function EstimatorAndContact({ profile }) {
  const [engagementType, setEngagementType] = useState('Full-Time Software Engineer Role')
  const [timeline, setTimeline] = useState('Immediate Start (Within 1-2 Weeks)')
  const [userNotes, setUserNotes] = useState('')
  const [copied, setCopied] = useState(false)

  const engagements = [
    'Full-Time Software Engineer Role',
    'Freelance .NET Core Architecture Build',
    'SQL Server Query Performance Tuning',
    'API & Payment Gateway Integration',
  ]

  const timelines = [
    'Immediate Start (Within 1-2 Weeks)',
    'Next 1-2 Months',
    'Flexible / Exploratory Discussion',
  ]

  const generateSubject = () => {
    return encodeURIComponent(`Inquiry regarding ${engagementType} - Shubham Patel Portfolio`)
  }

  const generateBodyText = () => {
    return `Hi Shubham,\n\nI am reaching out regarding: ${engagementType}.\nDesired Timeline: ${timeline}\n\nProject / Role Details:\n${userNotes || 'No additional notes provided yet.'}\n\nLooking forward to discussing further!`
  }

  const generateMailto = () => {
    return `mailto:${profile.email}?subject=${generateSubject()}&body=${encodeURIComponent(generateBodyText())}`
  }

  const handleCopyScope = () => {
    navigator.clipboard.writeText(generateBodyText())
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <footer className="contact-and-footer-section" id="contact">
      <div className="section-container">
        <div className="contact-card-shell">
          {/* Left Column: Interactive Inquiry Scoper Wizard */}
          <div className="scoper-wizard-column">
            <div className="section-badge badge-amber mb-3">
              <Sparkles size={14} />
              <span>Interactive Inquiry Wizard</span>
            </div>
            <h2 className="scoper-title">
              Let's Build Something That <span className="text-gradient-amber">Survives Real Users</span>
            </h2>
            <p className="scoper-desc">
              Whether you are looking to bring on a proven full-stack .NET engineer for your core team or need targeted SQL database performance optimization, select your parameters below to generate an instant inquiry.
            </p>

            <div className="wizard-step-group">
              <label className="wizard-step-label">01. Select Engagement Type</label>
              <div className="wizard-chips-grid">
                {engagements.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`wizard-chip ${engagementType === item ? 'active' : ''}`}
                    onClick={() => setEngagementType(item)}
                  >
                    <span>{item}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="wizard-step-group">
              <label className="wizard-step-label">02. Select Timeline / Start Date</label>
              <div className="wizard-chips-grid">
                {timelines.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`wizard-chip ${timeline === item ? 'active' : ''}`}
                    onClick={() => setTimeline(item)}
                  >
                    <span>{item}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="wizard-step-group">
              <label className="wizard-step-label">03. Project Scope or Role Notes (Optional)</label>
              <textarea
                className="wizard-textarea"
                rows={3}
                placeholder="e.g. We are building a high-traffic government or fintech portal with ASP.NET Core and SQL Server requiring 99.9% uptime..."
                value={userNotes}
                onChange={(e) => setUserNotes(e.target.value)}
              />
            </div>

            <div className="wizard-actions-row">
              <a
                href={generateMailto()}
                className="btn-primary-lg glowing-btn-amber"
              >
                <Send size={18} />
                <span>Launch Email with Tailored Scope</span>
              </a>

              <button
                type="button"
                className="btn-copy-scope"
                onClick={handleCopyScope}
              >
                {copied ? <Check size={18} className="text-green" /> : <Copy size={18} />}
                <span>{copied ? 'Scope Copied!' : 'Copy Inquiry Text'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Direct Engineering Channels & Bio */}
          <div className="direct-channels-column">
            <div className="channels-inner-box">
              <div className="channels-header">
                <Terminal size={22} className="text-cyan" />
                <span>Direct Engineering Contacts</span>
              </div>

              <div className="channels-list">
                <a href={`mailto:${profile.email}`} className="channel-item-card">
                  <div className="channel-icon text-cyan">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="channel-label">Direct Email</span>
                    <strong className="channel-value">{profile.email}</strong>
                  </div>
                </a>

                <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="channel-item-card">
                  <div className="channel-icon text-green">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="channel-label">Phone & WhatsApp</span>
                    <strong className="channel-value">{profile.phone}</strong>
                  </div>
                </a>

                <div className="channel-item-card static">
                  <div className="channel-icon text-purple">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="channel-label">Location</span>
                    <strong className="channel-value">{profile.location}</strong>
                  </div>
                </div>
              </div>

              <div className="channels-social-strip">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-strip-btn"
                >
                  <FaLinkedin size={20} />
                  <span>LinkedIn Profile</span>
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-strip-btn"
                >
                  <FaGithub size={20} />
                  <span>GitHub Profile</span>
                </a>
              </div>

              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="btn-resume-download-full"
              >
                <Download size={18} />
                <span>Download Official Resume (.PDF)</span>
              </a>

              <div className="channels-security-note">
                <ShieldCheck size={16} className="text-green" />
                <span>Available for immediate technical interviews & architecture review.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Copyright */}
        <div className="footer-bottom-bar">
          <div className="footer-left-meta">
            <span className="footer-brand-txt">SHUBHAM PATEL // .NET & SQL ARCHITECT</span>
            <span className="footer-copy">© {new Date().getFullYear()} Shubham Patel. Engineered for high performance & reliability.</span>
          </div>

          <a href="#top" className="btn-back-to-top" aria-label="Back to Top">
            <span>Back to Top</span>
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
