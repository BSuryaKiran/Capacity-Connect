import { useState, useMemo } from 'react';
import {
  trainerProfile,
  trainerStats,
  trainerCourses as initialCourses,
  upcomingTrainingSessions as initialSessions,
  learnerProgressSummary as initialLearners,
  pendingSubmissions as initialSubmissions,
  assessmentSummary,
  trainerAnnouncements as initialAnnouncements,
} from '../data/trainerData';
import { useUser } from '../context/UserContext';
import { PageHeader, Button, Badge, ProgressBar, Modal } from '../components';
import Icon from '../components/Icon/Icon';
import './TrainerDashboardPage.css';

function TrainerDashboardPage() {
  const { user } = useUser();

  // ── Stateful Collections (allows dynamic additions & updates) ──
  const [courses, setCourses]           = useState(initialCourses);
  const [sessions, setSessions]         = useState(initialSessions);
  const [learners, setLearners]         = useState(initialLearners);
  const [submissions, setSubmissions]   = useState(initialSubmissions);
  const [announcements, setAnnouncements] = useState(initialAnnouncements);

  // ── Filters & Search ──
  const [courseFilter, setCourseFilter]     = useState('All');
  const [courseSearch, setCourseSearch]     = useState('');
  const [sessionFilter, setSessionFilter]   = useState('All');
  const [learnerFilter, setLearnerFilter]   = useState('All');
  const [learnerSearch, setLearnerSearch]   = useState('');

  // ── Modals & Drawers ──
  const [activeModal, setActiveModal]           = useState(null); // 'course' | 'session' | 'assessment' | 'announcement'
  const [selectedCourse, setSelectedCourse]     = useState(null);
  const [selectedSession, setSelectedSession]   = useState(null);
  const [selectedLearner, setSelectedLearner]   = useState(null);
  const [gradingSubmission, setGradingSubmission] = useState(null);
  const [gradeScore, setGradeScore]             = useState('85');
  const [gradeFeedback, setGradeFeedback]       = useState('');
  const [toastMessage, setToastMessage]         = useState('');

  // ── Form States ──
  const [newCourse, setNewCourse]     = useState({ title: '', category: 'Professional Development', duration: '12 hours', modulesCount: 4 });
  const [newSession, setNewSession]   = useState({ title: '', date: '', time: '10:00 AM - 12:00 PM', mode: 'Online (MS Teams)', maxParticipants: 30, location: 'Virtual Room 1' });
  const [newAssessment, setNewAssessment] = useState({ title: '', course: 'Leadership Fundamentals', questions: 10, duration: 20, passingScore: 70 });
  const [newAnnouncement, setNewAnnouncement] = useState({ title: '', recipients: 'All Enrolled Learners' });

  // ── Helper: Show Toast ──
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  // ── Filtered Courses ──
  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      const matchesFilter = courseFilter === 'All' || c.status === courseFilter;
      const matchesSearch = c.title.toLowerCase().includes(courseSearch.toLowerCase()) ||
                            c.category.toLowerCase().includes(courseSearch.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [courses, courseFilter, courseSearch]);

  // ── Filtered Sessions ──
  const filteredSessions = useMemo(() => {
    return sessions.filter((s) => {
      if (sessionFilter === 'All') return true;
      if (sessionFilter === 'Online') return s.mode.toLowerCase().includes('online');
      if (sessionFilter === 'Hybrid') return s.mode.toLowerCase().includes('hybrid');
      if (sessionFilter === 'In-Person') return s.mode.toLowerCase().includes('in-person');
      return true;
    });
  }, [sessions, sessionFilter]);

  // ── Filtered Learners ──
  const filteredLearners = useMemo(() => {
    return learners.filter((l) => {
      const matchesFilter = learnerFilter === 'All' || l.status === learnerFilter;
      const matchesSearch = l.name.toLowerCase().includes(learnerSearch.toLowerCase()) ||
                            l.course.toLowerCase().includes(learnerSearch.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [learners, learnerFilter, learnerSearch]);

  // ── Handlers ──
  const handleCreateCourse = (e) => {
    e.preventDefault();
    if (!newCourse.title.trim()) return;
    const created = {
      id: `tc-${Date.now()}`,
      title: newCourse.title,
      category: newCourse.category,
      learners: 0,
      enrolled: 30,
      progress: 0,
      status: 'Active',
      statusVariant: 'success',
      lastUpdated: 'Just now',
      completionRate: 0,
      duration: newCourse.duration,
      modulesCount: Number(newCourse.modulesCount) || 4,
      modules: [
        { id: 'm-new-1', title: 'Module 1: Foundations & Fundamentals', duration: '2 hrs', completedBy: 0 },
        { id: 'm-new-2', title: 'Module 2: Practical Applications', duration: '3 hrs', completedBy: 0 },
      ],
    };
    setCourses([created, ...courses]);
    setActiveModal(null);
    setNewCourse({ title: '', category: 'Professional Development', duration: '12 hours', modulesCount: 4 });
    showToast(`Course "${created.title}" successfully created!`);
  };

  const handleScheduleSession = (e) => {
    e.preventDefault();
    if (!newSession.title.trim() || !newSession.date) return;
    const created = {
      id: `uts-${Date.now()}`,
      title: newSession.title,
      date: newSession.date,
      time: newSession.time,
      participants: 0,
      maxParticipants: Number(newSession.maxParticipants) || 30,
      status: 'Confirmed',
      statusVariant: 'success',
      mode: newSession.mode,
      location: newSession.location,
      agenda: 'Interactive workshop session covering key module objectives.',
      attendees: [],
    };
    setSessions([created, ...sessions]);
    setActiveModal(null);
    setNewSession({ title: '', date: '', time: '10:00 AM - 12:00 PM', mode: 'Online (MS Teams)', maxParticipants: 30, location: 'Virtual Room 1' });
    showToast(`Session "${created.title}" scheduled for ${created.date}!`);
  };

  const handleCreateAssessment = (e) => {
    e.preventDefault();
    if (!newAssessment.title.trim()) return;
    setActiveModal(null);
    setNewAssessment({ title: '', course: 'Leadership Fundamentals', questions: 10, duration: 20, passingScore: 70 });
    showToast(`Assessment "${newAssessment.title}" created and added to curriculum!`);
  };

  const handleCreateAnnouncement = (e) => {
    e.preventDefault();
    if (!newAnnouncement.title.trim()) return;
    const item = {
      id: `tan-${Date.now()}`,
      title: newAnnouncement.title,
      date: 'Just now',
      recipients: newAnnouncement.recipients,
    };
    setAnnouncements([item, ...announcements]);
    setActiveModal(null);
    setNewAnnouncement({ title: '', recipients: 'All Enrolled Learners' });
    showToast(`Announcement broadcasted to ${item.recipients}!`);
  };

  const handleGradeSubmission = (e) => {
    e.preventDefault();
    if (!gradingSubmission) return;
    setSubmissions(submissions.filter((s) => s.id !== gradingSubmission.id));
    showToast(`Graded submission for ${gradingSubmission.learnerName} (Score: ${gradeScore}%). Certificate dispatched!`);
    setGradingSubmission(null);
    setGradeFeedback('');
  };

  const handleSendReminder = (learnerName) => {
    showToast(`Progress reminder sent to ${learnerName}!`);
  };

  // Avatar Initials
  const trainerDisplayName = user?.role === 'Trainer' ? user.name : trainerProfile.name;
  const initials = trainerDisplayName.split(' ').map((n) => n[0]).join('').slice(0, 2);

  return (
    <div className="trainer-page">
      {/* Toast */}
      {toastMessage && (
        <div className="trainer-toast" role="status">
          <Icon name="check" size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ── Page Header ─────────────────────────────── */}
      <PageHeader
        title="Trainer Dashboard"
        description="Comprehensive portal for course administration, training workshops, cohort tracking, and assessment grading."
        breadcrumb={[{ label: 'Trainer Portal' }, { label: 'Dashboard' }]}
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveModal('announcement')}
              leftIcon={<Icon name="bell" size={14} />}
            >
              Broadcast Notice
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setActiveModal('course')}
              leftIcon={<Icon name="learning" size={14} />}
            >
              + Create Course
            </Button>
          </div>
        }
      />

      {/* ── Trainer Welcome Banner ──────────────────── */}
      <div className="trainer-banner">
        <div className="trainer-banner__left">
          <div className="trainer-banner__avatar">{initials}</div>
          <div>
            <h1 className="trainer-banner__name">Welcome back, {trainerDisplayName}!</h1>
            <p className="trainer-banner__role">
              <span>{user?.role === 'Trainer' ? user.role : trainerProfile.role}</span>
              <span>·</span>
              <span>{trainerProfile.specialisation}</span>
            </p>
            <p className="trainer-banner__dept">
              {user?.department || trainerProfile.department}
            </p>
            <div className="trainer-banner__badges">
              <span className="trainer-banner__pill">🎯 {trainerProfile.activeBatches} Active Cohorts</span>
              <span className="trainer-banner__pill">⏱ {trainerProfile.totalTrainingHours} Total Training Hrs</span>
              <span className="trainer-banner__pill">⭐ {trainerProfile.rating} / 5.0 Rating</span>
            </div>
          </div>
        </div>

        <div className="trainer-banner__actions">
          <button className="trainer-action-btn trainer-action-btn--primary" onClick={() => setActiveModal('course')}>
            + New Course
          </button>
          <button className="trainer-action-btn" onClick={() => setActiveModal('session')}>
            + Schedule Session
          </button>
          <button className="trainer-action-btn" onClick={() => setActiveModal('assessment')}>
            + Add Assessment
          </button>
        </div>
      </div>

      {/* ── Key Metrics Grid ────────────────────────── */}
      <section className="trainer-stats" aria-label="Trainer performance metrics">
        {trainerStats.map((s) => (
          <div key={s.id} className="trainer-stat">
            <div className={`trainer-stat__icon trainer-stat__icon--${s.color}`}>
              <Icon name={s.icon} size={22} />
            </div>
            <div className="trainer-stat__content">
              <div className="trainer-stat__val">{s.id === 'ts1' ? courses.length : s.value}</div>
              <div className="trainer-stat__label">{s.label}</div>
              <div className="trainer-stat__change">{s.change}</div>
              <div className="trainer-stat__subtext">{s.subtext}</div>
            </div>
          </div>
        ))}
      </section>

      {/* ── Broadcast Announcements Strip ──────────── */}
      {announcements.length > 0 && (
        <div className="trainer-announcement-strip">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <span style={{ fontSize: '1.25rem' }}>📢</span>
            <span className="trainer-announcement-strip__text">
              <strong>Latest Broadcast:</strong> {announcements[0].title} ({announcements[0].recipients})
            </span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setActiveModal('announcement')}>
            Post Update
          </Button>
        </div>
      )}

      {/* ── TWO COLUMN: Course Portfolio + Upcoming Workshops ── */}
      <div className="trainer-two-col">
        {/* Left: Course Portfolio */}
        <div className="trainer-section">
          <div className="trainer-section__header">
            <div className="trainer-section__title-group">
              <h2 className="trainer-section__title">Course Portfolio</h2>
              <Badge variant="primary" size="sm">{filteredCourses.length} Courses</Badge>
            </div>
            <Button variant="outline" size="sm" onClick={() => setActiveModal('course')}>
              + Add Course
            </Button>
          </div>

          <div className="trainer-section__body">
            {/* Filter controls */}
            <div className="trainer-controls-bar">
              <div className="trainer-tabs">
                {['All', 'Active', 'In Development'].map((tab) => (
                  <button
                    key={tab}
                    className={`trainer-tab-btn ${courseFilter === tab ? 'trainer-tab-btn--active' : ''}`}
                    onClick={() => setCourseFilter(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="trainer-search-box">
                <Icon name="knowledge" size={14} />
                <input
                  type="search"
                  placeholder="Search course..."
                  value={courseSearch}
                  onChange={(e) => setCourseSearch(e.target.value)}
                  aria-label="Search courses"
                />
              </div>
            </div>

            {/* Courses List */}
            {filteredCourses.map((c) => (
              <div key={c.id} className="trainer-course-card">
                <div className="trainer-course-card__top">
                  <div>
                    <h3 className="trainer-course-card__title">{c.title}</h3>
                    <div className="trainer-course-card__meta">
                      <span>🏷️ {c.category}</span>
                      <span>⏱️ {c.duration}</span>
                      <span>📚 {c.modulesCount} Modules</span>
                      <span>👥 {c.learners}/{c.enrolled} Enrolled</span>
                    </div>
                  </div>
                  <Badge variant={c.statusVariant} size="sm" dot>{c.status}</Badge>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-xs)', marginBottom: 4 }}>
                    <span style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>Cohort Completion Rate</span>
                    <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>{c.completionRate}%</span>
                  </div>
                  <ProgressBar value={c.completionRate} size="sm" variant="primary" />
                </div>

                <div className="trainer-course-card__actions">
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                    Updated {c.lastUpdated}
                  </span>
                  <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    <Button variant="ghost" size="sm" onClick={() => setSelectedCourse(c)}>
                      View Syllabus & Modules
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => showToast(`Editing "${c.title}"`)}>
                      Manage
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Upcoming Workshops & Sessions */}
        <div className="trainer-section">
          <div className="trainer-section__header">
            <div className="trainer-section__title-group">
              <h2 className="trainer-section__title">Upcoming Training Sessions</h2>
              <Badge variant="secondary" size="sm">{filteredSessions.length}</Badge>
            </div>
            <Button variant="outline" size="sm" onClick={() => setActiveModal('session')}>
              + Schedule
            </Button>
          </div>

          <div className="trainer-section__body">
            {/* Filter controls */}
            <div className="trainer-controls-bar">
              <div className="trainer-tabs">
                {['All', 'Online', 'Hybrid', 'In-Person'].map((mode) => (
                  <button
                    key={mode}
                    className={`trainer-tab-btn ${sessionFilter === mode ? 'trainer-tab-btn--active' : ''}`}
                    onClick={() => setSessionFilter(mode)}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Sessions List */}
            {filteredSessions.map((s) => (
              <div key={s.id} className="trainer-session-card">
                <div className="trainer-session-card__header">
                  <h3 className="trainer-session-card__title">{s.title}</h3>
                  <Badge variant={s.statusVariant} size="sm">{s.status}</Badge>
                </div>

                <div className="trainer-session-card__info">
                  <span>📅 <strong>{s.date}</strong></span>
                  <span>🕐 {s.time}</span>
                  <span>📍 {s.mode}</span>
                  <span>🏢 {s.location}</span>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-xs)', marginBottom: 2 }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Registered Attendance</span>
                    <span style={{ fontWeight: 600 }}>{s.participants}/{s.maxParticipants} Seats</span>
                  </div>
                  <ProgressBar
                    value={Math.round((s.participants / s.maxParticipants) * 100)}
                    size="sm"
                    variant={s.participants >= s.maxParticipants ? 'warning' : 'success'}
                  />
                </div>

                <div className="trainer-session-card__footer">
                  <Button variant="ghost" size="sm" onClick={() => setSelectedSession(s)}>
                    View Roster ({s.participants})
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => showToast(`Launching ${s.mode.includes('Online') ? 'virtual room' : 'session details'} for "${s.title}"`)}
                  >
                    {s.mode.includes('Online') ? '🎥 Launch Room' : 'Check In'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TWO COLUMN: Learner Progress Cohort + Assessments Grading Hub ── */}
      <div className="trainer-two-col">
        {/* Left: Learner Progress & Interventions */}
        <div className="trainer-section">
          <div className="trainer-section__header">
            <div className="trainer-section__title-group">
              <h2 className="trainer-section__title">Cohort Learner Progress</h2>
              <Badge variant="neutral" size="sm">{filteredLearners.length} Active</Badge>
            </div>
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>Real-time sync</span>
          </div>

          <div className="trainer-section__body">
            {/* Filters */}
            <div className="trainer-controls-bar">
              <div className="trainer-tabs">
                {['All', 'On Track', 'Ahead', 'Needs Support', 'At Risk'].map((st) => (
                  <button
                    key={st}
                    className={`trainer-tab-btn ${learnerFilter === st ? 'trainer-tab-btn--active' : ''}`}
                    onClick={() => setLearnerFilter(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <div className="trainer-search-box">
                <Icon name="knowledge" size={14} />
                <input
                  type="search"
                  placeholder="Search learner..."
                  value={learnerSearch}
                  onChange={(e) => setLearnerSearch(e.target.value)}
                  aria-label="Search learners"
                />
              </div>
            </div>

            {/* Learners list */}
            {filteredLearners.map((l) => (
              <div key={l.id} className="trainer-learner-item">
                <div className="trainer-learner-item__profile">
                  <div className="trainer-learner-item__avatar">
                    {l.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <div className="trainer-learner-item__name">{l.name}</div>
                    <div className="trainer-learner-item__course">{l.course}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <Badge variant={l.statusVariant} size="sm">{l.status}</Badge>
                  <div style={{ width: 100 }}>
                    <ProgressBar value={l.progress} size="sm" variant={l.statusVariant === 'danger' ? 'danger' : 'primary'} showValue />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedLearner(l)}>
                    Profile
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleSendReminder(l.name)}>
                    Send Nudge
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Assessment & Grading Center */}
        <div className="trainer-section">
          <div className="trainer-section__header">
            <div className="trainer-section__title-group">
              <h2 className="trainer-section__title">Assessments & Grading Hub</h2>
              <Badge variant="danger" size="sm">{submissions.length} Pending</Badge>
            </div>
            <Button variant="outline" size="sm" onClick={() => setActiveModal('assessment')}>
              + New Quiz
            </Button>
          </div>

          <div className="trainer-section__body">
            {/* Assessment Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
              {[
                { label: 'Pending',   val: submissions.length, color: 'var(--color-danger)' },
                { label: 'Graded',    val: assessmentSummary.completed, color: 'var(--color-success)' },
                { label: 'Avg Score', val: `${assessmentSummary.averageScore}%`, color: 'var(--color-primary)' },
                { label: 'Pass Rate', val: `${assessmentSummary.passRate}%`, color: 'var(--color-secondary)' },
              ].map((m) => (
                <div key={m.label} style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 800, color: m.color }}>{m.val}</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>{m.label}</div>
                </div>
              ))}
            </div>

            <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)', margin: 'var(--space-2) 0 0' }}>
              Submissions Requiring Review
            </p>

            {submissions.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
                🎉 All learner submissions have been reviewed and graded!
              </div>
            ) : (
              submissions.map((sub) => (
                <div key={sub.id} className="trainer-sub-row">
                  <div style={{ flex: 1, minWidth: 160 }}>
                    <p className="trainer-sub-row__title">{sub.learnerName}</p>
                    <div className="trainer-sub-row__meta">
                      <span>{sub.course}</span> · <span>Submitted: {sub.submittedAt}</span>
                    </div>
                  </div>
                  <Button variant="primary" size="sm" onClick={() => { setGradingSubmission(sub); setGradeScore('85'); }}>
                    Grade & Review
                  </Button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ── MODAL: Create Course ──────────────────────── */}
      <Modal isOpen={activeModal === 'course'} onClose={() => setActiveModal(null)} title="Create New Course" size="md">
        <form onSubmit={handleCreateCourse} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Course Title *
            </label>
            <input
              required
              placeholder="e.g. Advanced Public Policy & Leadership"
              value={newCourse.title}
              onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Category
              </label>
              <select
                value={newCourse.category}
                onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              >
                <option>Professional Development</option>
                <option>Soft Skills</option>
                <option>Governance</option>
                <option>Leadership</option>
                <option>Data & Analytics</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Estimated Duration
              </label>
              <input
                placeholder="e.g. 14 hours"
                value={newCourse.duration}
                onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Number of Modules
            </label>
            <input
              type="number"
              min="1"
              max="20"
              value={newCourse.modulesCount}
              onChange={(e) => setNewCourse({ ...newCourse, modulesCount: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
            <Button variant="outline" size="sm" type="button" onClick={() => setActiveModal(null)}>Cancel</Button>
            <Button variant="primary" size="sm" type="submit">Create & Publish Course</Button>
          </div>
        </form>
      </Modal>

      {/* ── MODAL: Schedule Session ─────────────────────── */}
      <Modal isOpen={activeModal === 'session'} onClose={() => setActiveModal(null)} title="Schedule Training Workshop" size="md">
        <form onSubmit={handleScheduleSession} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Session Title *
            </label>
            <input
              required
              placeholder="e.g. Strategic Communication Masterclass"
              value={newSession.title}
              onChange={(e) => setNewSession({ ...newSession, title: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Date *
              </label>
              <input
                required
                type="date"
                value={newSession.date}
                onChange={(e) => setNewSession({ ...newSession, date: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Time Window
              </label>
              <input
                placeholder="10:00 AM - 12:00 PM"
                value={newSession.time}
                onChange={(e) => setNewSession({ ...newSession, time: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Delivery Mode
              </label>
              <select
                value={newSession.mode}
                onChange={(e) => setNewSession({ ...newSession, mode: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              >
                <option>Online (MS Teams)</option>
                <option>Hybrid — Auditorium & Online</option>
                <option>In-Person — Training Room</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Max Capacity
              </label>
              <input
                type="number"
                value={newSession.maxParticipants}
                onChange={(e) => setNewSession({ ...newSession, maxParticipants: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Location or Meeting Link
            </label>
            <input
              placeholder="e.g. MS Teams Room 4 / Auditorium B"
              value={newSession.location}
              onChange={(e) => setNewSession({ ...newSession, location: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
            <Button variant="outline" size="sm" type="button" onClick={() => setActiveModal(null)}>Cancel</Button>
            <Button variant="primary" size="sm" type="submit">Publish Session</Button>
          </div>
        </form>
      </Modal>

      {/* ── MODAL: Create Assessment ──────────────────── */}
      <Modal isOpen={activeModal === 'assessment'} onClose={() => setActiveModal(null)} title="Create Cohort Assessment" size="md">
        <form onSubmit={handleCreateAssessment} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Assessment Title *
            </label>
            <input
              required
              placeholder="e.g. Leadership Strategy Capstone Quiz"
              value={newAssessment.title}
              onChange={(e) => setNewAssessment({ ...newAssessment, title: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Associated Course
            </label>
            <select
              value={newAssessment.course}
              onChange={(e) => setNewAssessment({ ...newAssessment, course: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
            >
              {courses.map((c) => <option key={c.id}>{c.title}</option>)}
            </select>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Duration (minutes)
              </label>
              <input
                type="number"
                value={newAssessment.duration}
                onChange={(e) => setNewAssessment({ ...newAssessment, duration: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Passing Score (%)
              </label>
              <input
                type="number"
                value={newAssessment.passingScore}
                onChange={(e) => setNewAssessment({ ...newAssessment, passingScore: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
            <Button variant="outline" size="sm" type="button" onClick={() => setActiveModal(null)}>Cancel</Button>
            <Button variant="primary" size="sm" type="submit">Add to Assessment Bank</Button>
          </div>
        </form>
      </Modal>

      {/* ── MODAL: Broadcast Notice ───────────────────── */}
      <Modal isOpen={activeModal === 'announcement'} onClose={() => setActiveModal(null)} title="Broadcast Announcement to Cohorts" size="md">
        <form onSubmit={handleCreateAnnouncement} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Announcement Message *
            </label>
            <textarea
              required
              rows={3}
              placeholder="e.g. Please remember that all module 3 submissions are due this Friday."
              value={newAnnouncement.title}
              onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontFamily: 'inherit' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Target Audience
            </label>
            <select
              value={newAnnouncement.recipients}
              onChange={(e) => setNewAnnouncement({ ...newAnnouncement, recipients: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
            >
              <option>All Enrolled Learners (142 Learners)</option>
              <option>Leadership Fundamentals Cohort (38 Learners)</option>
              <option>Effective Communication Cohort (55 Learners)</option>
              <option>Stakeholder Engagement Cohort (32 Learners)</option>
            </select>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
            <Button variant="outline" size="sm" type="button" onClick={() => setActiveModal(null)}>Cancel</Button>
            <Button variant="primary" size="sm" type="submit">Broadcast Now</Button>
          </div>
        </form>
      </Modal>

      {/* ── MODAL: View Course Syllabus & Modules ─────── */}
      <Modal isOpen={!!selectedCourse} onClose={() => setSelectedCourse(null)} title={selectedCourse?.title || 'Course Details'} size="lg">
        {selectedCourse && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--color-bg-subtle)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)' }}>
              <div>
                <strong>Category:</strong> {selectedCourse.category} · <strong>Duration:</strong> {selectedCourse.duration}
              </div>
              <Badge variant={selectedCourse.statusVariant}>{selectedCourse.status}</Badge>
            </div>

            <h4 style={{ margin: 'var(--space-2) 0 0', fontSize: 'var(--font-size-sm)', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
              Curriculum Modules Breakdown
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {selectedCourse.modules?.map((m, idx) => (
                <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
                  <div>
                    <strong>Module {idx + 1}:</strong> {m.title}
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>Estimated Time: {m.duration}</div>
                  </div>
                  <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-primary)' }}>
                    {m.completedBy} Completed
                  </span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-2)' }}>
              <Button variant="primary" size="sm" onClick={() => setSelectedCourse(null)}>Close Syllabus</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* ── MODAL: View Session Roster ────────────────── */}
      <Modal isOpen={!!selectedSession} onClose={() => setSelectedSession(null)} title={`Session Attendees — ${selectedSession?.title}`} size="md">
        {selectedSession && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)' }}>
              <strong>Date & Time:</strong> {selectedSession.date} at {selectedSession.time}
              <br />
              <strong>Location:</strong> {selectedSession.location}
            </div>

            <h4 style={{ margin: 'var(--space-1) 0 0', fontSize: 'var(--font-size-sm)', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
              Enrolled Attendees ({selectedSession.attendees?.length || 0})
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {selectedSession.attendees?.map((att, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-2) var(--space-3)', borderBottom: '1px solid var(--color-border)' }}>
                  <span style={{ fontWeight: 600 }}>{att.name}</span>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{att.department}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="primary" size="sm" onClick={() => setSelectedSession(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* ── MODAL: View Learner Profile ───────────────── */}
      <Modal isOpen={!!selectedLearner} onClose={() => setSelectedLearner(null)} title={`Learner Record — ${selectedLearner?.name}`} size="md">
        {selectedLearner && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: 0 }}>{selectedLearner.name}</h3>
                <p style={{ margin: 0, fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>Enrolled in: {selectedLearner.course}</p>
              </div>
              <Badge variant={selectedLearner.statusVariant}>{selectedLearner.status}</Badge>
            </div>

            <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 'var(--font-size-sm)' }}>
                <span>Overall Course Progress</span>
                <strong>{selectedLearner.progress}%</strong>
              </div>
              <ProgressBar value={selectedLearner.progress} size="md" variant={selectedLearner.statusVariant === 'danger' ? 'danger' : 'primary'} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-3)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                <span>Modules: {selectedLearner.completedModules} / {selectedLearner.totalModules} Completed</span>
                <span>Quiz Score: {selectedLearner.score}%</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)' }}>
              <Button variant="outline" size="sm" onClick={() => { handleSendReminder(selectedLearner.name); setSelectedLearner(null); }}>
                Send Reminder
              </Button>
              <Button variant="primary" size="sm" onClick={() => setSelectedLearner(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* ── MODAL: Grade Submission ───────────────────── */}
      <Modal isOpen={!!gradingSubmission} onClose={() => setGradingSubmission(null)} title="Grade & Review Learner Assessment" size="md">
        {gradingSubmission && (
          <form onSubmit={handleGradeSubmission} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontWeight: 700 }}>Learner: {gradingSubmission.learnerName}</div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{gradingSubmission.course}</div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', marginTop: 2 }}>{gradingSubmission.assessmentTitle}</div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Awarded Score (0 - 100) *
              </label>
              <input
                type="number"
                min="0"
                max="100"
                required
                value={gradeScore}
                onChange={(e) => setGradeScore(e.target.value)}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Instructor Feedback & Comments
              </label>
              <textarea
                rows={3}
                placeholder="Well-formulated policy brief with comprehensive stakeholder considerations. Excellent work."
                value={gradeFeedback}
                onChange={(e) => setGradeFeedback(e.target.value)}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontFamily: 'inherit' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)' }}>
              <Button variant="outline" size="sm" type="button" onClick={() => setGradingSubmission(null)}>Cancel</Button>
              <Button variant="primary" size="sm" type="submit">Submit Grade & Dispatch Certificate</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}

export default TrainerDashboardPage;
