import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'

/* Staggered fade-in-up animation variants */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
})

const scaleIn = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
})

export default function HeroSection({ metrics }) {
  return (
    <section className="hero-section" id="top">
      {/* Background Ambient Orbs & Grid */}
      <div className="hero-glow-orb orb-primary" />
      <div className="hero-glow-orb orb-secondary" />
      <div className="hero-dot-grid" />

      <div className="section-container hero-container-split">
        {/* Left Column — Typography & Value Prop */}
        <div className="hero-copy-column">
          {/* Subtle availability badge */}
          <motion.div
            className="hero-status-badge"
            variants={fadeUp(0)}
            initial="hidden"
            animate="visible"
          >
            <span className="status-dot" />
            <span className="status-text">Available for full-time & freelance</span>
          </motion.div>

          {/* Clean, bold heading — single solid color */}
          <motion.h1
            className="hero-heading"
            variants={fadeUp(0.1)}
            initial="hidden"
            animate="visible"
          >
            Shubham Patel
          </motion.h1>

          {/* Simple role subtitle */}
          <motion.p
            className="hero-subtitle"
            variants={fadeUp(0.18)}
            initial="hidden"
            animate="visible"
          >
            Full-Stack .NET Developer · 3+ Years Building Production Platforms
          </motion.p>

          {/* Shortened description — room to breathe */}
          <motion.p
            className="hero-description"
            variants={fadeUp(0.26)}
            initial="hidden"
            animate="visible"
          >
            I engineer reliable, high-concurrency web applications for government and
            enterprise scale — combining robust .NET backends, optimized SQL databases,
            and responsive modern frontends.
          </motion.p>

          {/* Minimalist inline stat list */}
          <motion.div
            className="hero-stat-list"
            variants={fadeUp(0.34)}
            initial="hidden"
            animate="visible"
          >
            <span>SQL Tuning (-40% Latency)</span>
            <span className="stat-divider">•</span>
            <span>1M+ Active Users</span>
            <span className="stat-divider">•</span>
            <span>Aadhaar & DigiLocker</span>
          </motion.div>

          {/* CTA Buttons with visual hierarchy */}
          <motion.div
            className="hero-cta-group"
            variants={fadeUp(0.42)}
            initial="hidden"
            animate="visible"
          >
            <a href="#sandbox" className="btn-hero-primary">
              <Sparkles size={17} />
              <span>Test My Architecture Live</span>
              <ArrowUpRight size={17} />
            </a>
            <a href="#work" className="btn-hero-ghost">
              <span>Explore Selected Work</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column — Clean Profile Visual */}
        <motion.div
          className="hero-visual-column"
          variants={scaleIn(0.5)}
          initial="hidden"
          animate="visible"
        >
          <div className="hero-profile-visual">
            {/* Organic gradient mesh background */}
            <div className="gradient-mesh" />
            <img
              src="/shubham.jpeg?v=2"
              alt="Shubham Patel"
              className="hero-profile-img"
            />
          </div>
        </motion.div>
      </div>

      {/* Metrics Row */}
      <div className="section-container">
        <motion.div
          className="hero-metrics-grid"
          variants={fadeUp(0.6)}
          initial="hidden"
          animate="visible"
        >
          {metrics.map((m) => (
            <div className="hero-metric-box" key={m.label}>
              <strong className="metric-num">{m.value}</strong>
              <span className="metric-lbl">{m.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div
        className="scroll-indicator-wrapper"
        variants={fadeUp(0.8)}
        initial="hidden"
        animate="visible"
      >
        <div className="scroll-indicator-pill">
          <div className="scroll-indicator-dot" />
        </div>
        <span className="scroll-indicator-text">Scroll</span>
      </motion.div>
    </section>
  )
}
