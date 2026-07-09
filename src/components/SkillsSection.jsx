import { useState } from 'react'
import { ServerCog, Database, Globe2, ShieldCheck, Code2, CheckCircle, ArrowRight, Cpu, Layers } from 'lucide-react'

export default function SkillsSection({ skills }) {
  const [activeCategory, setActiveCategory] = useState('Backend')

  const categoryHighlights = {
    Backend: {
      tagline: 'High-Concurrency C# & ASP.NET Core Engine',
      summary: 'Experienced in developing scalable RESTful APIs, MVC controllers, layered domain-driven design, and secure authentication workflows (JWT, OAuth 2.0).',
      codeSnippet: `// ASP.NET Core Middleware & Dependency Injection Setup
services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
        .AddJwtBearer(options => { ... });
services.AddScoped<IPlayerRegistryRepository, SqlServerPlayerRepository>();
services.AddMemoryCache(); // High-speed in-memory caching`,
      metrics: ['8+ Enterprise Apps Deployed', '10,000+ Requests/min handled', 'Zero-downtime deployments'],
    },
    Database: {
      tagline: 'SQL Server Query Optimization & Schema Architecture',
      summary: 'Deep expertise in writing complex stored procedures, dynamic query rewrites, B-Tree covering indexes, execution plan analysis, and deadlock prevention.',
      codeSnippet: `-- Execution Plan Optimization & Stored Procedure Strategy
CREATE PROCEDURE dbo.sp_GetAggregatedDistrictStats
    @StateID INT, @PageSize INT = 50
AS
BEGIN
    SET NOCOUNT ON;
    SELECT TOP (@PageSize) DistrictName, TotalAthletes, EvaluationAverage
    FROM dbo.DistrictStats WITH (INDEX(IX_DistrictStats_State))
    WHERE StateID = @StateID AND IsActive = 1;
END;`,
      metrics: ['-40% Query Latency Reduced', '100,000+ Record Datasets', 'Stored Procedure Compilation'],
    },
    Frontend: {
      tagline: 'Modern Responsive UI with React & Angular',
      summary: 'Crafting clean, accessible, and highly responsive user interfaces across React, TypeScript, Angular, and Razor Pages that seamlessly integrate with backend APIs.',
      codeSnippet: `// React Custom Hook for High-Performance State Debouncing
export function useDebouncedSearch(apiEndpoint, delay = 300) {
  const [results, setResults] = useState([]);
  useEffect(() => {
    const handler = setTimeout(() => fetchResults(apiEndpoint), delay);
    return () => clearTimeout(handler);
  }, [apiEndpoint]);
  return results;
}`,
      metrics: ['Smooth Micro-animations', 'Accessibility Compliant', 'Mobile/Tablet Geofenced Views'],
    },
    Systems: {
      tagline: 'Production Support, Docker & Layered Architecture',
      summary: 'Skilled in deploying load-balanced infrastructure, diagnosing post-deployment SQL bottlenecks, Docker containerization, and Git/Postman automation.',
      codeSnippet: `# Production Dockerfile for ASP.NET Core 8 Microservice
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80 443

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["src/ApiGateway/ApiGateway.csproj", "src/ApiGateway/"]
RUN dotnet restore "src/ApiGateway/ApiGateway.csproj"
COPY . .
RUN dotnet publish -c Release -o /app/publish`,
      metrics: ['60% Post-Deployment Bugs Cut', '99.9% Uptime Maintained', 'Aadhaar / DigiLocker / GPS APIs'],
    },
  }

  const currentHighlight = categoryHighlights[activeCategory] || categoryHighlights.Backend

  return (
    <section className="skills-section" id="skills">
      <div className="section-container">
        <div className="section-header-centered">
          <div className="section-badge badge-cyan">
            <Code2 size={14} />
            <span>Technical Stack & Architecture Mastery</span>
          </div>
          <h2 className="section-title">
            Full-Stack Delivery with <span className="text-gradient-cyan">Backend & SQL Depth</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Comfortable across the entire software lifecycle—from database schema architecture and query optimization to high-throughput .NET Core APIs and responsive frontend UIs.
          </p>
        </div>

        {/* Interactive Matrix Shell */}
        <div className="skills-matrix-shell">
          {/* Left Grid: Skill Category Cards */}
          <div className="skills-category-list">
            {skills.map((group) => {
              const Icon = group.icon || ServerCog
              const isActive = activeCategory === group.title
              return (
                <div
                  key={group.title}
                  className={`skill-category-card ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(group.title)}
                >
                  <div className="skill-card-top">
                    <div className="skill-card-icon">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="skill-card-title">{group.title}</h3>
                      <span className="skill-card-count">{group.items.length} Core Technologies</span>
                    </div>
                  </div>

                  <div className="skill-tags-cloud">
                    {group.items.map((item) => (
                      <span key={item} className="skill-tag-chip">
                        {item}
                      </span>
                    ))}
                  </div>

                  {isActive && <div className="active-glow-indicator" />}
                </div>
              )
            })}
          </div>

          {/* Right Deep-Dive Highlight Panel */}
          <div className="skills-highlight-panel animate-fade-in" key={activeCategory}>
            <div className="panel-header">
              <span className="panel-eyebrow">// ARCHITECTURE PROFICIENCY FOCUS</span>
              <h3 className="panel-main-title">{currentHighlight.tagline}</h3>
              <p className="panel-summary">{currentHighlight.summary}</p>
            </div>

            <div className="panel-metrics-row">
              {currentHighlight.metrics.map((m) => (
                <div className="p-metric-chip" key={m}>
                  <CheckCircle size={15} className="text-green flex-shrink-0" />
                  <span>{m}</span>
                </div>
              ))}
            </div>

            <div className="panel-code-box">
              <div className="code-box-header">
                <span>Production Blueprint Example ({activeCategory})</span>
                <span className="code-badge">Verified Practice</span>
              </div>
              <pre className="code-box-body">
                <code>{currentHighlight.codeSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
