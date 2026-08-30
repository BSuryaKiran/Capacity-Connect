import { useState, useMemo, useEffect } from 'react';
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
import {
  addCourse,
  addTraining,
  addAssessment,
  getTrainerCourses,
  getAllTrainings,
  addTrainerLibraryResource,
  getTrainerAssessmentResults,
  deleteCourse,
  deleteTraining,
  deleteAssessment,
  publishHomepageAnnouncement,
  getHomepageAnnouncements,
  syncCoursesFromBackend,
  syncTrainingsFromBackend,
  syncAssessmentsFromBackend,
  syncAssessmentResultsFromBackend,
  syncAnnouncementsFromBackend,
} from '../services/storageService';
import { PageHeader, Button, Badge, ProgressBar, Modal } from '../components';
import Icon from '../components/Icon/Icon';
import './TrainerDashboardPage.css';

function TrainerDashboardPage() {
  const { user } = useUser();

  // ── Stateful Collections synced with LocalStorage ──
  const [courses, setCourses]           = useState(() => getTrainerCourses(user));
  const [sessions, setSessions]         = useState(() => getAllTrainings());
  const [learners, setLearners]         = useState(initialLearners);
  const [submissions, setSubmissions]   = useState(initialSubmissions);
  const [quizResults, setQuizResults]   = useState(() => getTrainerAssessmentResults(user));
  const [announcements, setAnnouncements] = useState(() => getHomepageAnnouncements());

  // Sync on user change — also pull from backend
  useEffect(() => {
    const sync = async () => {
      const updatedCourses = await syncCoursesFromBackend();
      setCourses(updatedCourses.filter((c) => !user?.isCustom || c.isTrainerAdded));
      const updatedSessions = await syncTrainingsFromBackend();
      setSessions(updatedSessions);
      const updatedResults = await syncAssessmentResultsFromBackend(undefined, user?.email);
      setQuizResults(updatedResults);
      const updatedAnnouncements = await syncAnnouncementsFromBackend();
      if (Array.isArray(updatedAnnouncements) && updatedAnnouncements.length > 0) {
        setAnnouncements(updatedAnnouncements);
      }
    };
    sync();
  }, [user]);

  // ── Filters & Search ──
  const [courseFilter, setCourseFilter]     = useState('All');
  const [courseSearch, setCourseSearch]     = useState('');
  const [sessionFilter, setSessionFilter]   = useState('All');
  const [learnerFilter, setLearnerFilter]   = useState('All');
  const [learnerSearch, setLearnerSearch]   = useState('');
  const [gradingTab, setGradingTab]         = useState('results'); // 'results' | 'reviews'

  // ── Modals & Drawers ──
  const [activeModal, setActiveModal]           = useState(null); // 'course' | 'session' | 'assessment' | 'announcement' | 'resource'
  const [selectedCourse, setSelectedCourse]     = useState(null);
  const [selectedSession, setSelectedSession]   = useState(null);
  const [selectedLearner, setSelectedLearner]   = useState(null);
  const [selectedQuizResult, setSelectedQuizResult] = useState(null);
  const [gradingSubmission, setGradingSubmission] = useState(null);
  const [gradeScore, setGradeScore]             = useState('85');
  const [gradeFeedback, setGradeFeedback]       = useState('');
  const [toastMessage, setToastMessage]         = useState('');

  // ── Form States ──
  const [newCourse, setNewCourse] = useState({
    title: '',
    category: 'Professional Development',
    level: 'Intermediate',
    targetCompetency: 'Strategic Leadership & Governance',
    duration: '12 hours',
    maxEnrolled: 35,
    description: '',
    prerequisites: 'Open to all registered learners across departments.',
    modules: [
      { id: 'mod-1', title: 'Module 1: Foundations & Legal Frameworks', duration: '2.5 hrs', topics: 'Constitutional basis, ethics, and statutory guidelines.' },
      { id: 'mod-2', title: 'Module 2: Practical Implementation & Strategy', duration: '3.0 hrs', topics: 'Case studies, stakeholder management, and project execution.' },
      { id: 'mod-3', title: 'Module 3: Institutional Impact & Assessment', duration: '2.5 hrs', topics: 'Performance indicators, audit evaluation, and review.' },
    ],
  });

  const [newSession, setNewSession]   = useState({ title: '', date: '', time: '10:00 AM - 12:00 PM', mode: 'Online (MS Teams)', maxParticipants: 30, location: 'Virtual Room 1' });
  const [newAssessment, setNewAssessment] = useState({
    title: '',
    course: 'Leadership Fundamentals',
    duration: 20,
    passingScore: 70,
    dueDate: '2026-09-15',
    format: 'MCQ Questionnaire',
    questions: [
      {
        id: 'q-1',
        question: 'Which statutory article provides constitutional safeguards for civil service officers?',
        type: 'single', // 'single' (only one answer) or 'multiple' (more than one answer)
        options: [
          'Article 311 of the Constitution',
          'Article 14 Fundamental Right to Equality',
          'Article 356 Emergency Provisions',
          'Article 370 Special Status Act',
        ],
        correctIndices: [0],
        explanation: 'Article 311 provides safeguards against arbitrary dismissal, removal, or reduction in rank.',
      },
      {
        id: 'q-2',
        question: 'Which of the following are recognized core competencies for Digital Governance in public service?',
        type: 'multiple',
        options: [
          'Data privacy and citizen record security',
          'Automated bureaucratic paper filing',
          'Inter-departmental API integration and interoperability',
          'Citizen-centric grievance portal design',
        ],
        correctIndices: [0, 2, 3],
        explanation: 'Digital governance emphasizes data security, open APIs, and citizen-centric portal design.',
      },
    ],
  });
  const [newAnnouncement, setNewAnnouncement] = useState({ title: '', recipients: 'All Enrolled Learners' });

  // ── Trainer Library Upload State ──
  const [newResource, setNewResource] = useState({
    title: '',
    type: 'Recorded Lecture',
    format: 'Video (45 mins)',
    course: 'Strategic Leadership & Governance',
    url: 'https://capacityconnect.gov.in/resources/lecture-session.mp4',
    description: '',
  });

  const handleUploadResource = async (e) => {
    e.preventDefault();
    if (!newResource.title.trim()) return;
    await addTrainerLibraryResource(newResource, user);
    setActiveModal(null);
    setNewResource({
      title: '',
      type: 'Recorded Lecture',
      format: 'Video (45 mins)',
      course: 'Strategic Leadership & Governance',
      url: 'https://capacityconnect.gov.in/resources/lecture-session.mp4',
      description: '',
    });
    showToast(`"${newResource.title}" uploaded to Trainee Resource Library!`);
  };

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    if (!newAnnouncement.title.trim()) return;

    await publishHomepageAnnouncement({
      title: newAnnouncement.title,
      content: newAnnouncement.title,
      priority: 'Medium',
      author: `${user?.name || 'Dr. Sarah Williams'} (Trainer)`,
    });

    setActiveModal(null);
    setNewAnnouncement({ title: '', recipients: 'All Enrolled Learners' });
    showToast('Announcement broadcasted live to backend and portal homepage!');

    const updated = await syncAnnouncementsFromBackend();
    if (Array.isArray(updated) && updated.length > 0) {
      setAnnouncements(updated);
    }
  };

  // ── Module Setup Handlers for Course Creation ──
  const handleModuleCountChange = (count) => {
    const targetCount = Math.max(1, Math.min(12, Number(count) || 1));
    const current = [...newCourse.modules];
    if (targetCount > current.length) {
      for (let i = current.length; i < targetCount; i++) {
        current.push({
          id: `mod-${Date.now()}-${i + 1}`,
          title: `Module ${i + 1}: Custom Study Topic`,
          duration: '2.5 hrs',
          topics: 'Curriculum slides and practical evaluation.',
        });
      }
    } else if (targetCount < current.length) {
      current.splice(targetCount);
    }
    setNewCourse((prev) => ({ ...prev, modules: current }));
  };

  const handleModuleFieldChange = (index, field, val) => {
    const updated = [...newCourse.modules];
    updated[index] = { ...updated[index], [field]: val };
    setNewCourse((prev) => ({ ...prev, modules: updated }));
  };

  const handleAddModule = () => {
    const nextIdx = newCourse.modules.length + 1;
    setNewCourse((prev) => ({
      ...prev,
      modules: [
        ...prev.modules,
        {
          id: `mod-${Date.now()}-${nextIdx}`,
          title: `Module ${nextIdx}: Custom Topic Title`,
          duration: '2.5 hrs',
          topics: 'Lecture notes and exercises.',
        },
      ],
    }));
  };

  const handleRemoveModule = (index) => {
    if (newCourse.modules.length <= 1) return;
    const updated = newCourse.modules.filter((_, idx) => idx !== index);
    setNewCourse((prev) => ({ ...prev, modules: updated }));
  };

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
  const handleCreateCourse = async (e) => {
    e.preventDefault();
    if (!newCourse.title.trim()) return;
    const created = await addCourse(newCourse, user);
    setCourses((prev) => [created, ...prev]);
    setActiveModal(null);
    setNewCourse({
      title: '',
      category: 'Professional Development',
      level: 'Intermediate',
      targetCompetency: 'Strategic Leadership & Governance',
      duration: '12 hours',
      maxEnrolled: 35,
      description: '',
      prerequisites: 'Open to all registered learners across departments.',
      modules: [
        { id: `mod-${Date.now()}-1`, title: 'Module 1: Foundations & Legal Frameworks', duration: '2.5 hrs', topics: 'Constitutional basis and guidelines.' },
        { id: `mod-${Date.now()}-2`, title: 'Module 2: Practical Implementation & Strategy', duration: '3.0 hrs', topics: 'Case studies and execution.' },
      ],
    });
    showToast(`Course "${created.title}" with ${created.modules?.length ?? created.modulesCount ?? 0} custom modules successfully published to learners!`);
  };

  const handleDeleteCourse = async (courseId, courseTitle) => {
    await deleteCourse(courseId);
    setCourses((prev) => prev.filter((c) => String(c.id) !== String(courseId)));
    showToast(`Course "${courseTitle}" removed from the system.`);
  };

  const handleScheduleSession = async (e) => {
    e.preventDefault();
    if (!newSession.title.trim() || !newSession.date) return;
    const created = await addTraining(newSession, user);
    setSessions((prev) => [created, ...prev]);
    setActiveModal(null);
    setNewSession({ title: '', date: '', time: '10:00 AM - 12:00 PM', mode: 'Online (MS Teams)', maxParticipants: 30, location: 'Virtual Room 1' });
    showToast(`Session "${created.title}" scheduled and reflected in learners' calendar!`);
  };

  const handleDeleteSession = async (sessionId, sessionTitle) => {
    await deleteTraining(sessionId);
    setSessions((prev) => prev.filter((s) => String(s.id) !== String(sessionId)));
    showToast(`Session "${sessionTitle}" removed.`);
  };

  // ── Quiz Question & Option Builder Handlers ──
  const handleAddQuestion = () => {
    const nextNum = newAssessment.questions.length + 1;
    setNewAssessment((prev) => ({
      ...prev,
      questions: [
        ...prev.questions,
        {
          id: `q-${Date.now()}-${nextNum}`,
          question: '',
          type: 'single',
          options: ['Option A', 'Option B', 'Option C', 'Option D'],
          correctIndices: [0],
          explanation: '',
        },
      ],
    }));
  };

  const handleRemoveQuestion = (qIndex) => {
    if (newAssessment.questions.length <= 1) return;
    setNewAssessment((prev) => ({
      ...prev,
      questions: prev.questions.filter((_, idx) => idx !== qIndex),
    }));
  };

  const handleQuestionFieldChange = (qIndex, field, value) => {
    setNewAssessment((prev) => {
      const qs = [...prev.questions];
      qs[qIndex] = { ...qs[qIndex], [field]: value };
      if (field === 'type' && value === 'single' && qs[qIndex].correctIndices.length > 1) {
        qs[qIndex].correctIndices = [qs[qIndex].correctIndices[0]];
      }
      return { ...prev, questions: qs };
    });
  };

  const handleAddOption = (qIndex) => {
    setNewAssessment((prev) => {
      const qs = [...prev.questions];
      const currentOpts = qs[qIndex].options;
      const nextLetter = String.fromCharCode(65 + currentOpts.length);
      qs[qIndex] = {
        ...qs[qIndex],
        options: [...currentOpts, `Option ${nextLetter}`],
      };
      return { ...prev, questions: qs };
    });
  };

  const handleRemoveOption = (qIndex, optIndex) => {
    setNewAssessment((prev) => {
      const qs = [...prev.questions];
      if (qs[qIndex].options.length <= 2) return prev; // Minimum 2 options required
      const newOpts = qs[qIndex].options.filter((_, idx) => idx !== optIndex);
      const newCorrect = qs[qIndex].correctIndices
        .filter((idx) => idx !== optIndex)
        .map((idx) => (idx > optIndex ? idx - 1 : idx));
      qs[qIndex] = {
        ...qs[qIndex],
        options: newOpts,
        correctIndices: newCorrect.length > 0 ? newCorrect : [0],
      };
      return { ...prev, questions: qs };
    });
  };

  const handleOptionTextChange = (qIndex, optIndex, val) => {
    setNewAssessment((prev) => {
      const qs = [...prev.questions];
      const opts = [...qs[qIndex].options];
      opts[optIndex] = val;
      qs[qIndex] = { ...qs[qIndex], options: opts };
      return { ...prev, questions: qs };
    });
  };

  const handleToggleCorrectOption = (qIndex, optIndex) => {
    setNewAssessment((prev) => {
      const qs = [...prev.questions];
      const q = qs[qIndex];
      if (q.type === 'single') {
        qs[qIndex] = { ...q, correctIndices: [optIndex] };
      } else {
        const exists = q.correctIndices.includes(optIndex);
        let nextIndices;
        if (exists) {
          nextIndices = q.correctIndices.filter((i) => i !== optIndex);
          if (nextIndices.length === 0) nextIndices = [optIndex]; // At least 1 must remain correct
        } else {
          nextIndices = [...q.correctIndices, optIndex];
        }
        qs[qIndex] = { ...q, correctIndices: nextIndices };
      }
      return { ...prev, questions: qs };
    });
  };

  const handleCreateAssessment = async (e) => {
    e.preventDefault();
    if (!newAssessment.title.trim()) return;
    const created = await addAssessment(newAssessment, user);
    setActiveModal(null);
    setNewAssessment({
      title: '',
      course: 'Leadership Fundamentals',
      duration: 20,
      passingScore: 70,
      dueDate: '2026-09-15',
      format: 'MCQ Questionnaire',
      questions: [
        {
          id: `q-${Date.now()}-1`,
          question: '',
          type: 'single',
          options: ['Option A', 'Option B', 'Option C', 'Option D'],
          correctIndices: [0],
          explanation: '',
        },
      ],
    });
    showToast(`Assessment "${created.title}" with ${created.questionsCount} custom questions published for learners!`);
  };

  const handleDeleteAssessment = async (assessmentId, assessmentTitle) => {
    await deleteAssessment(assessmentId);
    showToast(`Assessment "${assessmentTitle}" removed.`);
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
          <button className="trainer-action-btn" onClick={() => setActiveModal('resource')}>
            + Upload Material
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
                  <Button
                    variant="ghost"
                    size="sm"
                    style={{ color: 'var(--color-danger)' }}
                    onClick={() => handleDeleteSession(s.id, s.title)}
                  >
                    🗑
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

            {/* Grading & Results View Switcher Tabs */}
            <div style={{ display: 'flex', gap: 'var(--space-2)', borderBottom: '1px solid var(--color-border)', margin: 'var(--space-2) 0 var(--space-3)' }}>
              <button
                type="button"
                className={`trainer-tab-btn ${gradingTab === 'results' ? 'trainer-tab-btn--active' : ''}`}
                onClick={() => setGradingTab('results')}
                style={{ fontSize: '11px', padding: '4px 10px' }}
              >
                📊 Quiz Results ({quizResults.length})
              </button>
              <button
                type="button"
                className={`trainer-tab-btn ${gradingTab === 'reviews' ? 'trainer-tab-btn--active' : ''}`}
                onClick={() => setGradingTab('reviews')}
                style={{ fontSize: '11px', padding: '4px 10px' }}
              >
                📝 Review Submissions ({submissions.length})
              </button>
            </div>

            {gradingTab === 'results' ? (
              quizResults.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
                  No learner quiz results recorded yet.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  {quizResults.map((res) => (
                    <div key={res.id} className="trainer-sub-row" style={{ padding: 'var(--space-3)' }}>
                      <div style={{ flex: 1, minWidth: 140 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                          <span style={{ fontWeight: 700, fontSize: 'var(--font-size-sm)' }}>{res.learnerName}</span>
                          <Badge variant={res.passed ? 'success' : 'danger'} size="sm">
                            {res.score}% {res.passed ? 'Passed' : 'Needs Retake'}
                          </Badge>
                        </div>
                        <div className="trainer-sub-row__meta" style={{ marginTop: 2 }}>
                          <span>{res.assessmentTitle}</span> · <span>Submitted: {res.submittedAt}</span>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedQuizResult(res)}
                      >
                        View Answers →
                      </Button>
                    </div>
                  ))}
                </div>
              )
            ) : (
              submissions.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
                  🎉 All learner subjective submissions have been reviewed and graded!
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
              )
            )}
          </div>
        </div>
      </div>

      {/* ── MODAL: Create Course (Title, Difficulty Level, Duration, Description & Modules) ── */}
      <Modal isOpen={activeModal === 'course'} onClose={() => setActiveModal(null)} title="Create & Publish New Course" size="lg">
        <form onSubmit={handleCreateCourse} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxHeight: '72vh', overflowY: 'auto', paddingRight: 4 }}>
          {/* 1. Course Title */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Course Title <span style={{ color: 'var(--color-danger)' }}>*</span>
            </label>
            <input
              required
              placeholder="e.g. Advanced Public Policy & Strategic Governance"
              value={newCourse.title}
              onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)' }}
            />
          </div>

          {/* 2. Difficulty Level & Estimated Duration */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Difficulty Level
              </label>
              <select
                value={newCourse.level}
                onChange={(e) => setNewCourse({ ...newCourse, level: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)' }}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
                <option>Executive</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Estimated Duration
              </label>
              <input
                placeholder="e.g. 12 hours"
                value={newCourse.duration}
                onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)' }}
              />
            </div>
          </div>

          {/* 3. Description */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Description
            </label>
            <textarea
              rows="3"
              placeholder="Describe the course summary, key learning objectives, and practical takeaways for learners..."
              value={newCourse.description}
              onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', resize: 'vertical' }}
            />
          </div>

          {/* 4. Custom Modules Builder (Kept identical) */}
          <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
              <div>
                <h4 style={{ margin: 0, fontSize: 'var(--font-size-sm)', fontWeight: 700 }}>
                  Curriculum Modules ({newCourse.modules.length})
                </h4>
                <p style={{ margin: 0, fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                  Select the number of modules and customize each module name and duration
                </p>
              </div>

              {/* Module Count Quick Selector */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', fontWeight: 600 }}>Quick Count:</span>
                {[2, 3, 4, 5, 6].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleModuleCountChange(num)}
                    className="btn btn--outline btn--sm"
                    style={{
                      padding: '2px 8px',
                      fontSize: '11px',
                      background: newCourse.modules.length === num ? 'var(--color-primary)' : 'var(--color-bg-surface)',
                      color: newCourse.modules.length === num ? '#fff' : 'inherit',
                      borderColor: newCourse.modules.length === num ? 'var(--color-primary)' : 'var(--color-border)',
                    }}
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleAddModule}
                  className="btn btn--secondary btn--sm"
                  style={{ padding: '2px 8px', fontSize: '11px' }}
                >
                  + Add Module
                </button>
              </div>
            </div>

            {/* Modules List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {newCourse.modules.map((mod, idx) => (
                <div
                  key={mod.id || idx}
                  style={{
                    background: 'var(--color-bg-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-3)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-2)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Module {idx + 1}
                    </span>
                    {newCourse.modules.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveModule(idx)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--color-danger)', fontSize: 'var(--font-size-xs)', cursor: 'pointer', fontWeight: 600 }}
                      >
                        Remove ✕
                      </button>
                    )}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-2)' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', color: 'var(--color-text-muted)', marginBottom: 2 }}>
                        Module Name / Title
                      </label>
                      <input
                        placeholder={`e.g. Module ${idx + 1}: Foundations & Legal Frameworks`}
                        value={mod.title}
                        onChange={(e) => handleModuleFieldChange(idx, 'title', e.target.value)}
                        style={{ width: '100%', padding: '6px 10px', fontSize: 'var(--font-size-xs)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', color: 'var(--color-text-muted)', marginBottom: 2 }}>
                        Est. Duration
                      </label>
                      <input
                        placeholder="e.g. 2.5 hrs"
                        value={mod.duration}
                        onChange={(e) => handleModuleFieldChange(idx, 'duration', e.target.value)}
                        style={{ width: '100%', padding: '6px 10px', fontSize: 'var(--font-size-xs)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '11px', color: 'var(--color-text-muted)', marginBottom: 2 }}>
                      Topics & Key Takeaways
                    </label>
                    <input
                      placeholder="e.g. Practical exercises, statutory case studies, and reading materials"
                      value={mod.topics || ''}
                      onChange={(e) => handleModuleFieldChange(idx, 'topics', e.target.value)}
                      style={{ width: '100%', padding: '6px 10px', fontSize: 'var(--font-size-xs)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
            <Button variant="outline" size="sm" type="button" onClick={() => setActiveModal(null)}>Cancel</Button>
            <Button variant="primary" size="sm" type="submit">Publish Course to Learners</Button>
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

      {/* ── MODAL: Create Assessment / Questionnaire with Custom Questions & Options ── */}
      <Modal isOpen={activeModal === 'assessment'} onClose={() => setActiveModal(null)} title="Create Cohort Questionnaire / Quiz" size="lg">
        <form onSubmit={handleCreateAssessment} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxHeight: '76vh', overflowY: 'auto', paddingRight: 4 }}>
          {/* Top Metadata */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Questionnaire / Quiz Title <span style={{ color: 'var(--color-danger)' }}>*</span>
            </label>
            <input
              required
              placeholder="e.g. Strategic Public Policy & Administrative Law Quiz"
              value={newAssessment.title}
              onChange={(e) => setNewAssessment({ ...newAssessment, title: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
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
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Questionnaire Format
              </label>
              <select
                value={newAssessment.format}
                onChange={(e) => setNewAssessment({ ...newAssessment, format: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              >
                <option>MCQ Questionnaire</option>
                <option>Subjective Case Review</option>
                <option>Practical Policy Exercise</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-3)' }}>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Duration (min)
              </label>
              <input
                type="number"
                min="5"
                max="120"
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
                min="40"
                max="100"
                value={newAssessment.passingScore}
                onChange={(e) => setNewAssessment({ ...newAssessment, passingScore: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Submission Deadline <span style={{ color: 'var(--color-danger)' }}>*</span>
              </label>
              <input
                type="date"
                required
                value={newAssessment.dueDate}
                onChange={(e) => setNewAssessment({ ...newAssessment, dueDate: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              />
            </div>
          </div>

          {/* ── Interactive Question & Option Builder ────────────────── */}
          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 'var(--font-size-base)', fontWeight: 700 }}>
                  Questions & Answer Keys ({newAssessment.questions.length})
                </h3>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                  Set custom questions, choose option count, and configure single or multi-select answers.
                </span>
              </div>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={handleAddQuestion}
              >
                + Add Question
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {newAssessment.questions.map((q, qIdx) => (
                <div
                  key={q.id || qIdx}
                  style={{
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--space-4)',
                    background: 'var(--color-bg-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <span style={{ fontSize: '12px', fontWeight: 800, background: 'var(--color-primary-subtle)', color: 'var(--color-primary)', padding: '2px 8px', borderRadius: 'var(--radius-sm)' }}>
                        Q{qIdx + 1}
                      </span>
                      <strong style={{ fontSize: 'var(--font-size-sm)' }}>Question {qIdx + 1} Setup</strong>
                    </div>
                    {newAssessment.questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestion(qIdx)}
                        style={{ border: 'none', background: 'transparent', color: 'var(--color-danger)', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                      >
                        ✕ Remove Question
                      </button>
                    )}
                  </div>

                  {/* Question Text */}
                  <div style={{ marginBottom: 'var(--space-3)' }}>
                    <label style={{ display: 'block', fontSize: 'var(--font-size-xs)', fontWeight: 600, marginBottom: 4 }}>
                      Question Statement <span style={{ color: 'var(--color-danger)' }}>*</span>
                    </label>
                    <textarea
                      required
                      rows={2}
                      placeholder="e.g. Which statutory article provides constitutional safeguards for civil service officers?"
                      value={q.question}
                      onChange={(e) => handleQuestionFieldChange(qIdx, 'question', e.target.value)}
                      style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', resize: 'vertical' }}
                    />
                  </div>

                  {/* Question Type: Single or Multiple */}
                  <div style={{ marginBottom: 'var(--space-3)', background: 'var(--color-bg-surface)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                    <label style={{ display: 'block', fontSize: 'var(--font-size-xs)', fontWeight: 700, marginBottom: 6 }}>
                      Answer Mode (Single or Multiple Correct Answers)
                    </label>
                    <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 'var(--font-size-xs)', cursor: 'pointer', fontWeight: q.type === 'single' ? 700 : 500 }}>
                        <input
                          type="radio"
                          name={`q-type-${qIdx}`}
                          checked={q.type === 'single'}
                          onChange={() => handleQuestionFieldChange(qIdx, 'type', 'single')}
                        />
                        Single Choice (Only 1 correct answer)
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 'var(--font-size-xs)', cursor: 'pointer', fontWeight: q.type === 'multiple' ? 700 : 500 }}>
                        <input
                          type="radio"
                          name={`q-type-${qIdx}`}
                          checked={q.type === 'multiple'}
                          onChange={() => handleQuestionFieldChange(qIdx, 'type', 'multiple')}
                        />
                        Multiple Choice (More than 1 correct answer)
                      </label>
                    </div>
                  </div>

                  {/* Options List */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <label style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700 }}>
                        Answer Options ({q.options.length}) — <span style={{ fontWeight: 400, color: 'var(--color-text-muted)' }}>Check circle/box next to correct answer(s)</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => handleAddOption(qIdx)}
                        style={{ border: 'none', background: 'transparent', color: 'var(--color-primary)', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}
                      >
                        + Add Option
                      </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                      {q.options.map((optText, optIdx) => {
                        const isCorrect = q.correctIndices.includes(optIdx);
                        return (
                          <div
                            key={optIdx}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 'var(--space-2)',
                              background: isCorrect ? 'var(--color-success-subtle, #ECFDF5)' : 'var(--color-bg-surface)',
                              border: isCorrect ? '1px solid var(--color-success)' : '1px solid var(--color-border)',
                              borderRadius: 'var(--radius-md)',
                              padding: '6px 10px',
                            }}
                          >
                            <input
                              type={q.type === 'single' ? 'radio' : 'checkbox'}
                              name={`correct-choice-${qIdx}`}
                              checked={isCorrect}
                              onChange={() => handleToggleCorrectOption(qIdx, optIdx)}
                              title={isCorrect ? 'Marked as correct answer' : 'Click to mark as correct answer'}
                              style={{ cursor: 'pointer', width: 16, height: 16 }}
                            />
                            <span style={{ fontSize: '12px', fontWeight: 700, width: 22, color: isCorrect ? 'var(--color-success)' : 'var(--color-text-muted)' }}>
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <input
                              required
                              placeholder={`Option ${String.fromCharCode(65 + optIdx)} statement`}
                              value={optText}
                              onChange={(e) => handleOptionTextChange(qIdx, optIdx, e.target.value)}
                              style={{ flex: 1, padding: '6px 8px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: 'var(--font-size-xs)' }}
                            />
                            {isCorrect && (
                              <Badge variant="success" size="sm">Correct</Badge>
                            )}
                            {q.options.length > 2 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveOption(qIdx, optIdx)}
                                title="Remove Option"
                                style={{ border: 'none', background: 'transparent', color: 'var(--color-text-muted)', cursor: 'pointer', padding: '0 4px', fontSize: '13px' }}
                              >
                                ✕
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Explanation */}
                  <div style={{ marginTop: 'var(--space-3)' }}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: 2 }}>
                      Answer Explanation / Feedback Rationale (Shown to trainees after submission)
                    </label>
                    <input
                      placeholder="e.g. Constitutional basis explained under Article 311 safeguards."
                      value={q.explanation}
                      onChange={(e) => handleQuestionFieldChange(qIdx, 'explanation', e.target.value)}
                      style={{ width: '100%', padding: '6px 10px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-xs)' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={handleAddQuestion}
              style={{ marginTop: 'var(--space-3)', width: '100%', padding: 'var(--space-2)' }}
            >
              + Add Another Question
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', marginTop: 'var(--space-3)' }}>
            <Button variant="outline" size="sm" type="button" onClick={() => setActiveModal(null)}>Cancel</Button>
            <Button variant="primary" size="sm" type="submit">Publish Quiz with {newAssessment.questions.length} Question{newAssessment.questions.length !== 1 ? 's' : ''}</Button>
          </div>
        </form>
      </Modal>

      {/* ── MODAL: Upload to Trainer Library ────────────── */}
      <Modal isOpen={activeModal === 'resource'} onClose={() => setActiveModal(null)} title="Upload Study Material to Trainer Library" size="md">
        <form onSubmit={handleUploadResource} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Material Title <span style={{ color: 'var(--color-danger)' }}>*</span>
            </label>
            <input
              required
              placeholder="e.g. Masterclass: Public Administration Case Studies"
              value={newResource.title}
              onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Material Type
              </label>
              <select
                value={newResource.type}
                onChange={(e) => {
                  const type = e.target.value;
                  const format = type === 'Recorded Lecture' ? 'Video (MP4)' : type === 'Presentation' ? 'PDF Slides' : 'Document (PDF)';
                  setNewResource({ ...newResource, type, format });
                }}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              >
                <option>Recorded Lecture</option>
                <option>Presentation</option>
                <option>Study Material</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Format / File Info
              </label>
              <input
                value={newResource.format}
                onChange={(e) => setNewResource({ ...newResource, format: e.target.value })}
                placeholder="e.g. Video (45 mins) or PDF"
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Related Course
            </label>
            <input
              value={newResource.course}
              onChange={(e) => setNewResource({ ...newResource, course: e.target.value })}
              placeholder="e.g. Leadership Fundamentals"
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Resource URL / File Link
            </label>
            <input
              value={newResource.url}
              onChange={(e) => setNewResource({ ...newResource, url: e.target.value })}
              placeholder="https://capacityconnect.gov.in/resources/sample.pdf"
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Overview / Key Takeaways for Trainees
            </label>
            <textarea
              rows={2}
              value={newResource.description}
              onChange={(e) => setNewResource({ ...newResource, description: e.target.value })}
              placeholder="Provide a summary of what trainees will learn from this lecture/deck/guide..."
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
            <Button variant="outline" size="sm" type="button" onClick={() => setActiveModal(null)}>Cancel</Button>
            <Button variant="primary" size="sm" type="submit">Upload to Trainee Library</Button>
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxHeight: '74vh', overflowY: 'auto', paddingRight: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--color-bg-subtle)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              <div>
                <strong>Category:</strong> {selectedCourse.category} · <strong>Level:</strong> {selectedCourse.level || 'Intermediate'} · <strong>Duration:</strong> {selectedCourse.duration}
              </div>
              <Badge variant={selectedCourse.statusVariant}>{selectedCourse.status}</Badge>
            </div>

            {selectedCourse.description && (
              <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)' }}>
                <strong style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Description & Scope</strong>
                <p style={{ margin: '4px 0 0', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                  {selectedCourse.description}
                </p>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)', fontSize: 'var(--font-size-xs)', background: 'var(--color-bg-subtle)', padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)' }}>
              <div><strong>Target Competency:</strong> {selectedCourse.targetCompetency || 'Leadership & Governance'}</div>
              <div><strong>Prerequisites:</strong> {selectedCourse.prerequisites || 'Open to all learners'}</div>
            </div>

            <h4 style={{ margin: 'var(--space-2) 0 0', fontSize: 'var(--font-size-sm)', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
              Curriculum Modules Breakdown ({selectedCourse.modules?.length || selectedCourse.modulesCount || 0})
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {selectedCourse.modules?.map((m, idx) => (
                <div key={m.id || idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', background: 'var(--color-bg-surface)', gap: 'var(--space-3)' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <span style={{ fontSize: '11px', fontWeight: 700, background: 'var(--color-primary-subtle, #EFF6FF)', color: 'var(--color-primary)', padding: '2px 6px', borderRadius: 'var(--radius-sm)' }}>
                        Module {idx + 1}
                      </span>
                      <strong style={{ fontSize: 'var(--font-size-sm)' }}>{m.title}</strong>
                    </div>
                    {m.topics && (
                      <p style={{ margin: '4px 0 0', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                        {m.topics}
                      </p>
                    )}
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>
                      Estimated Time: {m.duration}
                    </div>
                  </div>
                  <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-primary)', background: 'var(--color-bg-subtle)', padding: '3px 8px', borderRadius: 'var(--radius-sm)', whiteSpace: 'nowrap' }}>
                    {m.completedBy || 0} Completed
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

      {/* ── MODAL: View Detailed Learner Quiz Answers ───── */}
      <Modal
        isOpen={!!selectedQuizResult}
        onClose={() => setSelectedQuizResult(null)}
        title={`Quiz Performance Review — ${selectedQuizResult?.learnerName}`}
        size="lg"
      >
        {selectedQuizResult && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxHeight: '74vh', overflowY: 'auto', paddingRight: 4 }}>
            <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              <div>
                <h4 style={{ margin: 0, fontSize: 'var(--font-size-base)' }}>{selectedQuizResult.assessmentTitle}</h4>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: 2 }}>
                  Course: {selectedQuizResult.course} · Learner: {selectedQuizResult.learnerName} ({selectedQuizResult.learnerEmail})
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '24px', fontWeight: 800, color: selectedQuizResult.passed ? 'var(--color-success)' : 'var(--color-danger)' }}>
                  {selectedQuizResult.score}%
                </div>
                <Badge variant={selectedQuizResult.passed ? 'success' : 'danger'} size="sm">
                  {selectedQuizResult.passed ? `✓ Passed (Threshold: ${selectedQuizResult.passingScore}%)` : '✗ Failed'}
                </Badge>
              </div>
            </div>

            <h4 style={{ margin: 'var(--space-2) 0 0', fontSize: 'var(--font-size-sm)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
              Question Breakdown ({selectedQuizResult.questionDetails?.length || 0} Questions)
            </h4>

            {(!selectedQuizResult.questionDetails || selectedQuizResult.questionDetails.length === 0) ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-6)', background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
                Detailed submission answers recorded with verified score of {selectedQuizResult.score}%.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {selectedQuizResult.questionDetails.map((qd, idx) => (
                  <div
                    key={idx}
                    style={{
                      border: '1px solid var(--color-border)',
                      borderLeft: `4px solid ${qd.isCorrect ? 'var(--color-success)' : 'var(--color-danger)'}`,
                      borderRadius: 'var(--radius-md)',
                      padding: 'var(--space-3) var(--space-4)',
                      background: 'var(--color-bg-surface)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                      <strong style={{ fontSize: 'var(--font-size-sm)' }}>
                        Q{idx + 1}. {qd.question}
                      </strong>
                      <Badge variant={qd.isCorrect ? 'success' : 'danger'} size="sm">
                        {qd.isCorrect ? 'Correct' : 'Incorrect'}
                      </Badge>
                    </div>

                    <div style={{ fontSize: 'var(--font-size-xs)', display: 'flex', flexDirection: 'column', gap: 4, marginTop: 'var(--space-2)' }}>
                      <div>
                        <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Trainee Selected: </span>
                        <span style={{ color: qd.isCorrect ? 'var(--color-success)' : 'var(--color-danger)', fontWeight: 600 }}>
                          {(qd.learnerSelected || []).join('; ') || 'No answer'}
                        </span>
                      </div>
                      {!qd.isCorrect && (
                        <div>
                          <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Correct Answer(s): </span>
                          <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>
                            {(qd.correctAnswers || []).join('; ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-2)' }}>
              <Button variant="outline" size="sm" onClick={() => setSelectedQuizResult(null)}>Close Review</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default TrainerDashboardPage;
