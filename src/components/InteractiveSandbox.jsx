import { useState, useEffect } from 'react'
import { Database, Server, Activity, Zap, Play, CheckCircle2, AlertTriangle, ShieldCheck, Cpu, ArrowRight, RefreshCw, Layers } from 'lucide-react'

export default function InteractiveSandbox() {
  const [activeTab, setActiveTab] = useState('sql')

  // SQL Simulator state
  const [useStoredProc, setUseStoredProc] = useState(true)
  const [useIndexing, setUseIndexing] = useState(true)
  const [useMemoryCache, setUseMemoryCache] = useState(true)
  const [isSimulating, setIsSimulating] = useState(false)
  const [queryCount, setQueryCount] = useState(14280)

  // API Simulator state
  const [apiPayload, setApiPayload] = useState('{\n  "athleteId": "UP-2026-9941",\n  "fullName": "Aarav Sharma",\n  "category": "Under-19 Athletics",\n  "digiLockerVerified": true,\n  "aadhaarToken": "SEC-HASH-8839201"\n}')
  const [apiStatus, setApiStatus] = useState(null)
  const [apiLoading, setApiLoading] = useState(false)

  // Telemetry real-time ticking
  useEffect(() => {
    const timer = setInterval(() => {
      setQueryCount((prev) => prev + Math.floor(Math.random() * 15) + 5)
    }, 1200)
    return () => clearInterval(timer)
  }, [])

  // Calculate simulated latency
  const calculateLatency = () => {
    let base = 840 // ms unoptimized
    if (useStoredProc) base -= 320
    if (useIndexing) base -= 380
    if (useMemoryCache) base = Math.max(11, base - 128)
    return base
  }

  const currentLatency = calculateLatency()
  const latencyReduction = Math.round(((840 - currentLatency) / 840) * 100)

  const handleRunQuery = () => {
    setIsSimulating(true)
    setTimeout(() => {
      setIsSimulating(false)
      setQueryCount((prev) => prev + 1)
    }, 400)
  }

  const handleTestApi = () => {
    setApiLoading(true)
    setApiStatus(null)
    setTimeout(() => {
      try {
        const parsed = JSON.parse(apiPayload)
        setApiStatus({
          code: 200,
          status: 'OK',
          latency: '14ms',
          response: {
            success: true,
            registrationId: `SGFI-REG-${Math.floor(100000 + Math.random() * 900000)}`,
            timestamp: new Date().toISOString(),
            identityChecks: {
              digiLockerStatus: parsed.digiLockerVerified ? 'VERIFIED_GOLD_SEAL' : 'PENDING',
              aadhaarBiometricHash: 'VALIDATED_HMAC_SHA256',
            },
            allocatedDistrictCode: 'UP-LKO-04',
            message: 'Player registration confirmed in .NET 8 High-Concurrency Cluster.',
          },
        })
      } catch (e) {
        setApiStatus({
          code: 400,
          status: 'Bad Request',
          latency: '4ms',
          response: {
            error: 'Invalid JSON payload structure provided to REST API Gateway.',
            details: e.message,
          },
        })
      }
      setApiLoading(false)
    }, 500)
  }

  return (
    <section className="sandbox-section" id="sandbox">
      <div className="section-container">
        <div className="sandbox-header">
          <div className="section-badge badge-cyan">
            <Zap size={14} />
            <span>Interactive Engineering Sandbox</span>
          </div>
          <h2 className="section-title">
            Test my <span className="text-gradient-cyan">Core Architecture</span> Live
          </h2>
          <p className="section-subtitle">
            Don't just take my word for it. Toggle high-concurrency .NET and SQL Server performance strategies below to see how I reduce latency by 40–98% for over 1M+ users in production.
          </p>

          {/* Sandbox Navigation Tabs */}
          <div className="sandbox-tabs">
            <button
              type="button"
              className={`sandbox-tab-btn ${activeTab === 'sql' ? 'active' : ''}`}
              onClick={() => setActiveTab('sql')}
            >
              <Database size={18} />
              <span>SQL Query Analyzer & Tuning</span>
              {latencyReduction > 40 && <span className="tab-pill">-{latencyReduction}% Latency</span>}
            </button>
            <button
              type="button"
              className={`sandbox-tab-btn ${activeTab === 'api' ? 'active' : ''}`}
              onClick={() => setActiveTab('api')}
            >
              <Server size={18} />
              <span>.NET 8 Microservice API Console</span>
            </button>
            <button
              type="button"
              className={`sandbox-tab-btn ${activeTab === 'telemetry' ? 'active' : ''}`}
              onClick={() => setActiveTab('telemetry')}
            >
              <Activity size={18} />
              <span>Live Cluster Telemetry</span>
            </button>
          </div>
        </div>

        {/* Sandbox Content Area */}
        <div className="sandbox-console-shell">
          <div className="console-top-bar">
            <div className="console-window-controls">
              <span className="dot dot-red" />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
            </div>
            <div className="console-title-display">
              {activeTab === 'sql' && '⚡ SQL_SERVER_QUERY_OPTIMIZER_v8.4.sql'}
              {activeTab === 'api' && '🌐 ASP_NET_CORE_GATEWAY // POST /api/v1/sgfi/register'}
              {activeTab === 'telemetry' && '🛰️ PRODUCTION_HEALTH_MONITOR // TECHNOSYS_CLUSTER_LKO'}
            </div>
            <div className="console-status-indicator">
              <span className="pulse-dot-green" />
              <span>CLUSTER ONLINE</span>
            </div>
          </div>

          {/* TAB 1: SQL OPTIMIZATION SIMULATOR */}
          {activeTab === 'sql' && (
            <div className="sandbox-pane sql-pane animate-fade-in">
              <div className="sql-grid">
                {/* Left: Controls & Query Setup */}
                <div className="sql-controls-box">
                  <h3 className="pane-title">
                    <Database className="icon-cyan" size={20} />
                    <span>Database Tuning Pipeline</span>
                  </h3>
                  <p className="pane-desc">
                    Simulating a complex multi-table join filtering <strong>100,000+ national athlete records</strong> with attendance and evaluation scores.
                  </p>

                  <div className="toggle-list">
                    <div className={`toggle-card ${useStoredProc ? 'active' : ''}`} onClick={() => setUseStoredProc(!useStoredProc)}>
                      <div className="toggle-info">
                        <span className="toggle-name">Precompiled Stored Procedure</span>
                        <span className="toggle-sub">Eliminates ad-hoc execution plan compilation overhead</span>
                      </div>
                      <div className="custom-switch">
                        <input type="checkbox" checked={useStoredProc} onChange={() => {}} readOnly />
                        <span className="switch-slider" />
                      </div>
                    </div>

                    <div className={`toggle-card ${useIndexing ? 'active' : ''}`} onClick={() => setUseIndexing(!useIndexing)}>
                      <div className="toggle-info">
                        <span className="toggle-name">Non-Clustered Covering Index</span>
                        <span className="toggle-sub">B-Tree index on (DistrictID, GameCategory) with Included columns</span>
                      </div>
                      <div className="custom-switch">
                        <input type="checkbox" checked={useIndexing} onChange={() => {}} readOnly />
                        <span className="switch-slider" />
                      </div>
                    </div>

                    <div className={`toggle-card ${useMemoryCache ? 'active' : ''}`} onClick={() => setUseMemoryCache(!useMemoryCache)}>
                      <div className="toggle-info">
                        <span className="toggle-name">In-Memory Result Caching (Redis/MemoryCache)</span>
                        <span className="toggle-sub">Serves hot lookup dictionaries instantly from RAM</span>
                      </div>
                      <div className="custom-switch">
                        <input type="checkbox" checked={useMemoryCache} onChange={() => {}} readOnly />
                        <span className="switch-slider" />
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn-execute-query glowing-btn"
                    onClick={handleRunQuery}
                    disabled={isSimulating}
                  >
                    <Play size={18} className={isSimulating ? 'animate-spin' : ''} />
                    <span>{isSimulating ? 'Executing Query Plan...' : 'Run Performance Benchmark'}</span>
                  </button>
                </div>

                {/* Right: Live Metrics & Execution Plan */}
                <div className="sql-results-box">
                  <div className="metrics-summary-bar">
                    <div className="metric-cell">
                      <span className="cell-label">Execution Latency</span>
                      <span className={`cell-value ${currentLatency < 50 ? 'text-green' : currentLatency < 300 ? 'text-yellow' : 'text-red'}`}>
                        {currentLatency} ms
                      </span>
                    </div>
                    <div className="metric-cell">
                      <span className="cell-label">Latency Cut</span>
                      <span className="cell-value text-cyan">-{latencyReduction}%</span>
                    </div>
                    <div className="metric-cell">
                      <span className="cell-label">Estimated Throughput</span>
                      <span className="cell-value text-purple">{Math.round(1000000 / currentLatency).toLocaleString()} req/s</span>
                    </div>
                  </div>

                  {/* Visual Latency Bar */}
                  <div className="latency-bar-container">
                    <div className="latency-bar-header">
                      <span>Query Speed vs. Legacy Baseline (840 ms)</span>
                      <strong>{currentLatency} ms ({100 - latencyReduction}% of original)</strong>
                    </div>
                    <div className="latency-track">
                      <div
                        className="latency-fill"
                        style={{
                          width: `${Math.max(4, (currentLatency / 840) * 100)}%`,
                          background: currentLatency < 50 ? 'var(--neon-green)' : currentLatency < 300 ? 'var(--neon-amber)' : '#ef4444'
                        }}
                      />
                    </div>
                  </div>

                  {/* Code Snippet / Execution Plan Output */}
                  <div className="code-display-shell">
                    <div className="code-header">
                      <span>EXEC SP_GetNationalTournamentStandings @District = 'UP', @PageSize = 50;</span>
                      <span className="badge-micro text-green">STATISTICS IO: LOGICAL READS {currentLatency < 50 ? '14' : '4,820'}</span>
                    </div>
                    <pre className="code-content">
                      <code>
{`-- [PRODUCTION QUERY EXECUTION LOG]
-- Mode: ${useStoredProc ? 'Compiled Stored Procedure (OPTIMIZED)' : 'Ad-hoc Dynamic SQL (LEGACY OVERHEAD)'}
-- Index Strategy: ${useIndexing ? 'INDEX SEEK on IX_Athletes_Category (Cost: 0.003s)' : 'FULL CLUSTERED INDEX SCAN (Cost: 0.720s) [! WARNING !]'}
-- Memory Buffer: ${useMemoryCache ? 'HIT from Distributed Redis Cache (0 IO Operations)' : 'MISS -> Disk Page Read Required'}

SELECT TOP (50) AthleteID, FullName, SchoolCode, EvaluationScore
FROM dbo.Athletes WITH (${useIndexing ? 'INDEX(IX_Athletes_Category)' : 'NOLOCK'})
WHERE StateID = 9 AND GameCategory = 'U19_CRICKET'
ORDER BY EvaluationScore DESC;

>> Execution complete. Total CPU Time: ${Math.round(currentLatency * 0.4)}ms | Elapsed Time: ${currentLatency}ms`}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ASP.NET CORE API CONSOLE */}
          {activeTab === 'api' && (
            <div className="sandbox-pane api-pane animate-fade-in">
              <div className="api-grid">
                {/* Left: Request Configuration */}
                <div className="api-request-box">
                  <div className="api-endpoint-bar">
                    <span className="http-method-badge">POST</span>
                    <span className="http-url">https://api.technosys-gov.in/v1/sgfi/player-registration</span>
                  </div>
                  <p className="pane-desc">
                    Send a high-concurrency registration payload protected by <strong>JWT OAuth 2.0</strong> and <strong>Aadhaar/DigiLocker verification hooks</strong>.
                  </p>

                  <div className="api-headers-preview">
                    <span className="header-key">Authorization:</span> <span className="header-val">Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6...</span>
                    <br />
                    <span className="header-key">Content-Type:</span> <span className="header-val">application/json; charset=utf-8</span>
                  </div>

                  <div className="json-editor-shell">
                    <div className="editor-top">
                      <span>Request Payload (JSON)</span>
                      <button type="button" className="btn-reset-json" onClick={() => setApiPayload('{\n  "athleteId": "UP-2026-9941",\n  "fullName": "Aarav Sharma",\n  "category": "Under-19 Athletics",\n  "digiLockerVerified": true,\n  "aadhaarToken": "SEC-HASH-8839201"\n}')}>
                        <RefreshCw size={12} /> Reset
                      </button>
                    </div>
                    <textarea
                      className="json-textarea"
                      value={apiPayload}
                      onChange={(e) => setApiPayload(e.target.value)}
                      rows={7}
                    />
                  </div>

                  <button
                    type="button"
                    className="btn-dispatch-api glowing-btn"
                    onClick={handleTestApi}
                    disabled={apiLoading}
                  >
                    <Server size={18} className={apiLoading ? 'animate-bounce' : ''} />
                    <span>{apiLoading ? 'Processing across .NET Cluster...' : 'Dispatch Request to ASP.NET Core Engine'}</span>
                  </button>
                </div>

                {/* Right: Response Output */}
                <div className="api-response-box">
                  <div className="response-header-bar">
                    <span>Server Response</span>
                    {apiStatus && (
                      <div className="status-chips">
                        <span className={`status-code ${apiStatus.code === 200 ? 'code-200' : 'code-400'}`}>
                          {apiStatus.code} {apiStatus.status}
                        </span>
                        <span className="latency-chip">⚡ {apiStatus.latency}</span>
                      </div>
                    )}
                  </div>

                  <div className="response-body-shell">
                    {apiLoading ? (
                      <div className="api-loading-state">
                        <div className="loader-spinner" />
                        <p>Authenticating JWT • Checking SQL Connection Pool • Writing Audit Trail...</p>
                      </div>
                    ) : apiStatus ? (
                      <pre className="json-response-output">
                        <code>{JSON.stringify(apiStatus.response, null, 2)}</code>
                      </pre>
                    ) : (
                      <div className="api-empty-state">
                        <ShieldCheck size={42} className="text-cyan-muted" />
                        <h4>Ready for API Dispatch</h4>
                        <p>Click "Dispatch Request" to simulate a real production transaction across Shubham's ASP.NET Core API layer.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: LIVE TELEMETRY & UPTIME MONITOR */}
          {activeTab === 'telemetry' && (
            <div className="sandbox-pane telemetry-pane animate-fade-in">
              <div className="telemetry-top-stats">
                <div className="t-stat-card">
                  <div className="t-stat-icon text-cyan">
                    <Activity size={24} />
                  </div>
                  <div className="t-stat-info">
                    <span className="t-label">National Users Served</span>
                    <strong className="t-value">1,048,290+</strong>
                    <span className="t-sub text-green">+4.2% month-over-month</span>
                  </div>
                </div>

                <div className="t-stat-card">
                  <div className="t-stat-icon text-purple">
                    <Cpu size={24} />
                  </div>
                  <div className="t-stat-info">
                    <span className="t-label">Live SQL Queries Processed</span>
                    <strong className="t-value">{queryCount.toLocaleString()}</strong>
                    <span className="t-sub text-cyan">~14ms avg response time</span>
                  </div>
                </div>

                <div className="t-stat-card">
                  <div className="t-stat-icon text-green">
                    <ShieldCheck size={24} />
                  </div>
                  <div className="t-stat-info">
                    <span className="t-label">Peak Infrastructure Uptime</span>
                    <strong className="t-value">99.99%</strong>
                    <span className="t-sub text-green">0 Unplanned Outages in 2025/26</span>
                  </div>
                </div>
              </div>

              {/* Cluster Health Grid */}
              <div className="telemetry-cluster-grid">
                <div className="cluster-node">
                  <div className="node-head">
                    <span className="node-title">Primary SQL Cluster (UP-North)</span>
                    <span className="node-status text-green">● HEALTHY</span>
                  </div>
                  <div className="node-bars">
                    <div className="bar-row">
                      <span>CPU Load (16 Cores)</span>
                      <span>18%</span>
                    </div>
                    <div className="bar-track"><div className="bar-fill cyan-fill" style={{ width: '18%' }} /></div>
                    <div className="bar-row mt-2">
                      <span>Buffer Cache Hit Ratio</span>
                      <span>99.4%</span>
                    </div>
                    <div className="bar-track"><div className="bar-fill green-fill" style={{ width: '99.4%' }} /></div>
                  </div>
                </div>

                <div className="cluster-node">
                  <div className="node-head">
                    <span className="node-title">ASP.NET Core API Gateway (Load Balanced)</span>
                    <span className="node-status text-green">● HEALTHY</span>
                  </div>
                  <div className="node-bars">
                    <div className="bar-row">
                      <span>Active Worker Threads</span>
                      <span>240 / 4,096</span>
                    </div>
                    <div className="bar-track"><div className="bar-fill purple-fill" style={{ width: '14%' }} /></div>
                    <div className="bar-row mt-2">
                      <span>Garbage Collection Gen 2 Latency</span>
                      <span>&lt; 0.8 ms</span>
                    </div>
                    <div className="bar-track"><div className="bar-fill green-fill" style={{ width: '6%' }} /></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
