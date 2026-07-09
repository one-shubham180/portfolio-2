import { BriefcaseBusiness, GraduationCap, CheckCircle2, Zap, ArrowRight, Calendar, MapPin, Building2 } from 'lucide-react'

export default function ExperienceTimeline({ services }) {
  const experiences = [
    {
      role: 'Full-Stack .NET Developer',
      company: 'Technosys Services Pvt Ltd',
      location: 'Lucknow, UP, India',
      duration: 'Mar 2023 – Present',
      type: 'Full-time • High-Concurrency Production Systems',
      highlights: [
        'Engineered and deployed 8+ enterprise full-stack applications serving over 1,000,000+ national and state-level users.',
        'Reduced reporting query latency by 40% through SQL Server stored procedures, B-Tree covering indexes, in-memory caching, and query rewrites.',
        'Integrated mission-critical government APIs including Aadhaar OTP, DigiLocker Document Verification, Payment Gateways, YouTube Media API, and GPS geofenced attendance.',
        'Cut post-deployment bugs by 60% through rigorous peer code reviews, architectural standards, and automated unit testing.',
        'Resolved critical SQL bottlenecks, deadlock loops, and deployment pipeline failures on high-traffic load-balanced infrastructure.',
      ],
      stack: ['ASP.NET Core 8', 'SQL Server 2022', 'C#', 'React', 'REST APIs', 'DigiLocker', 'ADO.NET / LINQ'],
    },
  ]

  const education = [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'Dr. M.C. Saxena Group of Colleges, Lucknow',
      duration: '2023 – 2026',
      badge: 'Current Higher Engineering Study',
    },
    {
      degree: 'Diploma in Information Technology',
      institution: 'Chatrapati Sahuji Maharaj Government Polytechnic, Ambedkar Nagar',
      duration: '2019 – 2022',
      badge: 'Core Foundation & Honors Diploma',
    },
  ]

  return (
    <section className="experience-section" id="experience">
      <div className="section-container">
        <div className="section-heading-split">
          <div>
            <div className="section-badge badge-green">
              <BriefcaseBusiness size={14} />
              <span>Production Experience & Education</span>
            </div>
            <h2 className="section-title">
              3+ Years Building <span className="text-gradient-green">High-Traffic Systems</span>
            </h2>
            <p className="section-subtitle">
              Currently engineering mission-critical government platforms across ASP.NET Core, SQL Server, React, Angular, and secure third-party integrations at Technosys Services.
            </p>
          </div>
        </div>

        {/* Experience Split Grid */}
        <div className="experience-split-layout">
          {/* Left Column: Work Experience Timeline */}
          <div className="timeline-column">
            <h3 className="column-title">
              <Building2 className="text-green" size={20} />
              <span>Industry Work History</span>
            </h3>

            <div className="timeline-container">
              <div className="timeline-laser-track" />

              {experiences.map((exp) => (
                <article className="timeline-card-cyber" key={exp.role}>
                  <div className="timeline-node-glow">
                    <BriefcaseBusiness size={18} />
                  </div>

                  <div className="exp-card-header">
                    <div>
                      <span className="exp-type-pill">{exp.type}</span>
                      <h4 className="exp-role">{exp.role}</h4>
                      <p className="exp-company">
                        {exp.company} <span className="exp-location">• {exp.location}</span>
                      </p>
                    </div>
                    <div className="exp-duration">
                      <Calendar size={14} />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  <ul className="exp-highlights-list">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet}>
                        <CheckCircle2 size={16} className="text-green flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="exp-stack-row">
                    {exp.stack.map((item) => (
                      <span key={item} className="exp-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Education & Freelance Capabilities */}
          <div className="education-column">
            <h3 className="column-title">
              <GraduationCap className="text-purple" size={20} />
              <span>Academic Credentials</span>
            </h3>

            <div className="education-cards-grid">
              {education.map((edu) => (
                <article className="education-card-cyber" key={edu.degree}>
                  <div className="edu-top-row">
                    <span className="edu-badge">{edu.badge}</span>
                    <span className="edu-duration">{edu.duration}</span>
                  </div>
                  <h4 className="edu-degree">{edu.degree}</h4>
                  <p className="edu-institution">{edu.institution}</p>
                </article>
              ))}
            </div>

            {/* Freelance & Consulting Services Box */}
            <div className="freelance-services-box mt-8">
              <div className="services-box-header">
                <Zap className="text-cyan" size={20} />
                <div>
                  <h4 className="services-title">Available for Specialized Consulting & Builds</h4>
                  <p className="services-desc">Useful where backend performance, database speed, and delivery both matter.</p>
                </div>
              </div>

              <div className="services-list-grid">
                {services.map((srv) => (
                  <div className="service-chip-item" key={srv}>
                    <ArrowRight size={14} className="text-cyan" />
                    <span>{srv}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
