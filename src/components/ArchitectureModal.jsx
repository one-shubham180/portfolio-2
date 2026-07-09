import { X, Layers, Database, Server, ShieldCheck, Cpu, ArrowRight, CheckCircle2, Lock, FileCode } from 'lucide-react'

export default function ArchitectureModal({ project, onClose }) {
  if (!project) return null

  // Custom data flow and technical details per project
  const getProjectDetails = (title) => {
    switch (title) {
      case 'SGFI':
        return {
          systemType: 'Distributed National Sports Registry & Event Engine',
          architectureFlow: [
            { step: 'Client Layer', desc: 'React & Razor Pages UI with client-side JWT check and offline validation' },
            { step: 'API Gateway', desc: 'ASP.NET Core 8 Web APIs with Rate Limiting (10,000 req/min) & CORS policies' },
            { step: 'Identity Layer', desc: 'Secure OAuth 2.0 + Aadhaar OTP & DigiLocker Document Verification Hooks' },
            { step: 'Data Engine', desc: 'SQL Server 2022 with Covering Indexes, Stored Procedures, and Redis Query Cache' },
            { step: 'Payment Node', desc: 'Encrypted Payment Gateway Integration with webhook reconciliation & retry queues' },
          ],
          sqlHighlights: 'Optimized 100,000+ national player records across 36 state federation schemas using table partitioning and non-clustered covering indexes.',
          codeSnippet: `// [ASP.NET Core Controller - High-Concurrency Athlete Registry]
[HttpPost("register")]
[Authorize(Roles = "StateSecretary,FederationAdmin")]
[ProducesResponseType(StatusCodes.Status200OK)]
public async Task<IActionResult> RegisterAthlete([FromBody] AthleteRegistrationDto dto)
{
    // 1. Verify DigiLocker & Aadhaar identity token via distributed cache
    var verificationStatus = await _identityService.ValidateDigiLockerSealAsync(dto.AadhaarHash);
    if (!verificationStatus.IsValid) return Unauthorized("Identity token mismatch.");

    // 2. Execute high-performance Stored Procedure to prevent deadlocks
    var registrationId = await _db.ExecuteScalarAsync<string>(
        "sp_RegisterNationalAthlete_v2",
        new { dto.FullName, dto.StateId, dto.GameCategory, dto.DOB },
        commandType: CommandType.StoredProcedure
    );

    await _cache.RemoveAsync($"standings_{dto.GameCategory}");
    return Ok(new { success = true, registrationId, status = "VERIFIED_GOLD" });
}`,
        }
      case 'Veerangana Portal':
        return {
          systemType: 'State-Wide Women Empowerment & Teacher Training Workflow Engine',
          architectureFlow: [
            { step: 'Client Layer', desc: 'Responsive ASP.NET MVC Views with dynamic form validation & GPS geolocation capture' },
            { step: 'Workflow Controller', desc: 'Multi-phase evaluation routing and automated district/block allocation logic' },
            { step: 'Media Pipeline', desc: 'Secure YouTube API integration with background video processing and access control' },
            { step: 'Attendance Engine', desc: 'GPS geo-fenced attendance check-in with audit logging and payment calculation' },
            { step: 'Data Storage', desc: 'Relational SQL Server database with high-performance reporting triggers' },
          ],
          sqlHighlights: 'Automated 4–5 hours/week of manual district-level data entry via scheduled SQL background jobs and automated payment calculation stored procedures.',
          codeSnippet: `// [ASP.NET MVC Service - Geofenced Teacher Attendance & Video Verification]
public async Task<AttendanceResult> RecordAttendanceAsync(int teacherId, double lat, double lng, string videoToken)
{
    // Validate GPS coordinates against allocated training center geofence (500m radius)
    bool isWithinGeofence = _geoService.CheckGeofenceBounds(lat, lng, teacherId);
    if (!isWithinGeofence) return AttendanceResult.Rejected("GPS outside assigned block radius.");

    // Verify secure YouTube media upload for evaluation evidence
    var mediaMeta = await _youtubeApi.VerifyVideoIntegrityAsync(videoToken);

    await _dbContext.Database.ExecuteSqlRawAsync(
        "EXEC sp_LogTeacherAttendance @TeacherID = {0}, @Lat = {1}, @Lng = {2}, @VideoID = {3}",
        teacherId, lat, lng, mediaMeta.VideoId
    );

    return AttendanceResult.Success("Attendance verified & payment batch updated.");
}`,
        }
      case 'PrernaUP':
      default:
        return {
          systemType: 'High-Concurrency FLN Teacher Training & Assessment Infrastructure',
          architectureFlow: [
            { step: 'Web Portal Layer', desc: 'High-speed teacher assessment interfaces optimized for low-bandwidth mobile connections' },
            { step: 'Assessment Engine', desc: '.NET Core Assessment & Validation API with dynamic grading and state management' },
            { step: 'Load Balancer', desc: 'Multi-node infrastructure maintaining 99.9% uptime during simultaneous state-wide exams' },
            { step: 'Reporting Cluster', desc: 'Real-time block and district aggregated reporting using indexed SQL read replicas' },
            { step: 'Audit Trail', desc: 'Immutable activity and score logs for state education department compliance' },
          ],
          sqlHighlights: 'Reduced reporting query latency by 40% using indexed views, query rewrites, and pre-aggregated statistical summary tables.',
          codeSnippet: `// [PrernaUP - High-Concurrency Assessment Submission Handler]
public async Task<AssessmentResponse> SubmitAssessmentAsync(int teacherId, List<AnswerDto> answers)
{
    using var transaction = await _dbContext.Database.BeginTransactionAsync(IsolationLevel.ReadCommitted);
    try
    {
        var score = _scoringEngine.CalculateFLNScore(answers);
        
        await _dbContext.TeacherEvaluations.AddAsync(new TeacherEvaluation {
            TeacherId = teacherId,
            Score = score.Total,
            Passed = score.Total >= 75,
            SubmittedAt = DateTime.UtcNow
        });

        // Trigger real-time district summary recalculation asynchronously
        _jobQueue.Enqueue<IDistrictReportJob>(job => job.UpdateBlockAggregationAsync(teacherId));
        
        await _dbContext.SaveChangesAsync();
        await transaction.CommitAsync();
        return new AssessmentResponse { Success = true, Score = score.Total };
    }
    catch (Exception ex)
    {
        await transaction.RollbackAsync();
        _logger.LogError(ex, "Assessment submission failed for Teacher {TeacherId}", teacherId);
        throw;
    }
}`,
        }
    }
  }

  const details = getProjectDetails(project.title)

  return (
    <div className="modal-backdrop animate-fade-in" onClick={onClose}>
      <div className="modal-cyber-shell animate-scale-up" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header-bar">
          <div className="modal-title-left">
            <div className="modal-icon-badge">
              <Layers size={18} className="text-cyan" />
            </div>
            <div>
              <span className="modal-eyebrow">SYSTEM ARCHITECTURE BLUEPRINT</span>
              <h3 className="modal-main-title">{project.title}: {project.subtitle}</h3>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close Blueprint">
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body-scroll">
          {/* Top Overview Banner */}
          <div className="modal-overview-banner">
            <div className="banner-left">
              <span className="banner-label">Engineering Classification</span>
              <strong className="banner-val">{details.systemType}</strong>
            </div>
            <div className="banner-right">
              <span className="banner-label">Database Performance Note</span>
              <p className="banner-desc">{details.sqlHighlights}</p>
            </div>
          </div>

          {/* Data Flow Architecture Pipeline */}
          <div className="architecture-pipeline-section">
            <h4 className="section-sub-heading">
              <Cpu size={16} className="text-cyan" />
              <span>Multi-Layer Data Flow & Security Pipeline</span>
            </h4>
            <div className="pipeline-steps-grid">
              {details.architectureFlow.map((flow, idx) => (
                <div className="pipeline-step-card" key={flow.step}>
                  <div className="step-number">0{idx + 1}</div>
                  <div className="step-content">
                    <strong className="step-title">{flow.step}</strong>
                    <p className="step-desc">{flow.desc}</p>
                  </div>
                  {idx < details.architectureFlow.length - 1 && (
                    <div className="step-connector">
                      <ArrowRight size={16} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Code & Schema Preview */}
          <div className="modal-code-section">
            <h4 className="section-sub-heading">
              <FileCode size={16} className="text-purple" />
              <span>Core .NET Engineering Implementation Snippet</span>
            </h4>
            <div className="code-editor-box">
              <div className="editor-top-bar">
                <span>{project.title.replace(/\s/g, '_')}_Controller.cs</span>
                <span className="editor-lang-badge">C# / ASP.NET Core</span>
              </div>
              <pre className="editor-code-body">
                <code>{details.codeSnippet}</code>
              </pre>
            </div>
          </div>

          {/* Key Impact Summary */}
          <div className="modal-impact-summary">
            <h4 className="section-sub-heading">
              <CheckCircle2 size={16} className="text-green" />
              <span>Verified Production Impact</span>
            </h4>
            <div className="modal-impact-grid">
              {project.impact.map((imp) => (
                <div className="impact-box-cell" key={imp}>
                  <ShieldCheck size={18} className="text-green flex-shrink-0" />
                  <span>{imp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="modal-footer-bar">
          <span className="footer-status">⚡ Verified Production Architecture • Built @ Technosys Services</span>
          <button type="button" className="btn-primary-sm glowing-btn" onClick={onClose}>
            <span>Done Inspecting</span>
          </button>
        </div>
      </div>
    </div>
  )
}
