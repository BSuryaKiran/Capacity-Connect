import { useState, useMemo } from 'react';
import { useUser } from '../context/UserContext';
import {
  getLearnerCourses,
  enrollLearner,
  getAllCourses,
  getTrainerLibrary,
  submitCourseFeedback,
  getCourseFeedback,
} from '../services/storageService';
import { PageHeader, Button, Badge, ProgressBar, Modal } from '../components';
import Icon from '../components/Icon/Icon';
import './LearningPage.css';

const CATEGORIES = ['All', 'Professional Development', 'Soft Skills', 'Governance', 'Leadership'];
const RESOURCE_TYPES = ['All Resources', 'Recorded Lecture', 'Presentation', 'Study Material'];

function LearningPage() {
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState('courses'); // 'courses' | 'library'
  const [coursesList, setCoursesList] = useState(() => {
    return user?.isCustom ? getLearnerCourses(user) : getAllCourses();
  });
  const [libraryList, setLibraryList] = useState(() => getTrainerLibrary());
  const [resourceTypeFilter, setResourceTypeFilter] = useState('All Resources');
  const [category, setCategory]       = useState('All');
  const [search, setSearch]           = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedResource, setSelectedResource] = useState(null);
  const [feedbackModalCourse, setFeedbackModalCourse] = useState(null);
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackRelevance, setFeedbackRelevance] = useState('Extremely Relevant');
  const [feedbackText, setFeedbackText] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const handleEnroll = (course) => {
    if (user?.email) {
      enrollLearner(user.email, course.id);
      setCoursesList((prev) =>
        prev.map((c) => (c.id === course.id ? { ...c, isEnrolled: true, progress: 10 } : c))
      );
      showToast(`Successfully enrolled in "${course.title}"!`);
    } else {
      showToast(`Enrolled in "${course.title}"!`);
    }
  };

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    submitCourseFeedback({
      courseId: feedbackModalCourse.id,
      courseTitle: feedbackModalCourse.title,
      learnerName: user?.name || 'Enrolled Trainee',
      rating: feedbackRating,
      contentRelevance: feedbackRelevance,
      feedbackText: feedbackText,
    });
    setFeedbackModalCourse(null);
    setFeedbackText('');
    setFeedbackRating(5);
    showToast(`Thank you! Your feedback for "${feedbackModalCourse.title}" has been submitted.`);
  };

  const filteredCourses = useMemo(() => {
    return coursesList.filter((c) => {
      const matchesCat = category === 'All' || (c.category && c.category.toLowerCase().includes(category.toLowerCase()));
      const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
                            (c.trainerName && c.trainerName.toLowerCase().includes(search.toLowerCase()));
      return matchesCat && matchesSearch;
    });
  }, [coursesList, category, search]);

  const filteredLibrary = useMemo(() => {
    return libraryList.filter((r) => {
      const matchesType = resourceTypeFilter === 'All Resources' || r.type === resourceTypeFilter;
      const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase()) ||
                            (r.course && r.course.toLowerCase().includes(search.toLowerCase())) ||
                            (r.trainerName && r.trainerName.toLowerCase().includes(search.toLowerCase()));
      return matchesType && matchesSearch;
    });
  }, [libraryList, resourceTypeFilter, search]);

  return (
    <div className="learning-page">
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: 'var(--space-6)',
          right: 'var(--space-6)',
          background: 'var(--color-gray-900)',
          color: '#fff',
          padding: 'var(--space-3) var(--space-5)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-xl)',
          fontSize: 'var(--font-size-sm)',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-3)',
          zIndex: 9999,
        }}>
          <Icon name="check" size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      <PageHeader
        title="Learning & Resource Hub"
        description="Browse accredited courses, syllabus modules, and access the trainer study library."
        breadcrumb={[{ label: 'Learning' }, { label: activeTab === 'courses' ? 'Course Catalog' : 'Trainer Library' }]}
        actions={
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', fontWeight: 600 }}>
            {activeTab === 'courses' ? `${filteredCourses.length} Courses Available` : `${filteredLibrary.length} Library Resources`}
          </span>
        }
      />

      {/* ── Main View Switcher Tabs ─────────────────────── */}
      <div style={{ display: 'flex', gap: 'var(--space-2)', borderBottom: '1px solid var(--color-border)', marginBottom: 'var(--space-5)' }}>
        <button
          type="button"
          onClick={() => setActiveTab('courses')}
          style={{
            padding: 'var(--space-3) var(--space-5)',
            border: 'none',
            background: 'transparent',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 600,
            cursor: 'pointer',
            borderBottom: activeTab === 'courses' ? '2px solid var(--color-primary)' : '2px solid transparent',
            color: activeTab === 'courses' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
          }}
        >
          📚 Course Catalog & Modules ({coursesList.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('library')}
          style={{
            padding: 'var(--space-3) var(--space-5)',
            border: 'none',
            background: 'transparent',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 600,
            cursor: 'pointer',
            borderBottom: activeTab === 'library' ? '2px solid var(--color-primary)' : '2px solid transparent',
            color: activeTab === 'library' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
          }}
        >
          🎥 Trainer Resource Library (Lectures, Decks & Materials) ({libraryList.length})
        </button>
      </div>

      {activeTab === 'courses' ? (
        <>
          {/* Courses Toolbar */}
          <div className="learning-toolbar">
            <div className="learning-categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`learning-cat-btn ${category === cat ? 'learning-cat-btn--active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="learning-search">
              <Icon name="knowledge" size={14} />
              <input
                type="search"
                placeholder="Search courses or trainers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search courses"
              />
            </div>
          </div>

          {/* Courses Grid */}
          {filteredCourses.length === 0 ? (
            <div style={{
              background: 'var(--color-bg-surface)',
              border: '1px dashed var(--color-border)',
              borderRadius: 'var(--radius-xl)',
              padding: 'var(--space-12) var(--space-6)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 'var(--space-3)',
            }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--color-bg-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                <Icon name="learning" size={28} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 var(--space-2)', fontSize: 'var(--font-size-lg)', fontWeight: 700 }}>
                  No Courses Published Yet
                </h3>
                <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', maxWidth: 480 }}>
                  {user?.isCustom
                    ? 'Your custom learner profile is ready. As soon as trainers add courses manually, they will appear here.'
                    : 'No courses match your active search or category filter.'}
                </p>
              </div>
            </div>
          ) : (
            <div className="learning-courses-grid">
              {filteredCourses.map((course) => (
                <div key={course.id} className="learning-course-card">
                  <div className="learning-course-card__top">
                    <div className="learning-course-card__tags">
                      <Badge variant="primary" size="sm">{course.category || 'Professional'}</Badge>
                      {course.isTrainerAdded && (
                        <Badge variant="secondary" size="sm">Trainer Added</Badge>
                      )}
                    </div>

                    <h3 className="learning-course-card__title">{course.title}</h3>

                    <div className="learning-course-card__meta">
                      <span>⏱️ {course.duration || '10 hours'}</span>
                      <span>📚 {course.modulesCount || course.modules?.length || 4} Modules</span>
                      <span>👥 {course.learners || 0} Learners</span>
                    </div>

                    {course.trainerName && (
                      <div className="learning-course-card__trainer">
                        <span>👤</span>
                        <span>Instructor: <strong>{course.trainerName}</strong></span>
                      </div>
                    )}
                  </div>

                  <div>
                    {course.isEnrolled ? (
                      <div style={{ marginBottom: 'var(--space-3)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-xs)', marginBottom: 2 }}>
                          <span>Enrolled Progress</span>
                          <strong>{course.progress || 10}%</strong>
                        </div>
                        <ProgressBar value={course.progress || 10} size="sm" variant="primary" />
                      </div>
                    ) : null}

                    <div className="learning-course-card__footer" style={{ gap: 'var(--space-1)', flexWrap: 'wrap' }}>
                      <Button variant="ghost" size="sm" onClick={() => setSelectedCourse(course)}>
                        Syllabus
                      </Button>
                      <button
                        type="button"
                        onClick={() => setFeedbackModalCourse(course)}
                        className="btn btn--outline btn--sm"
                        style={{ padding: '4px 8px', fontSize: '11px', color: 'var(--color-primary)' }}
                      >
                        ⭐ Feedback
                      </button>
                      <Button
                        variant={course.isEnrolled ? 'outline' : 'primary'}
                        size="sm"
                        onClick={() => handleEnroll(course)}
                      >
                        {course.isEnrolled ? 'Continue →' : 'Enroll Now'}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        /* ── Trainer Library View ───────────────────────── */
        <div>
          {/* Library Filters Toolbar */}
          <div className="learning-toolbar">
            <div className="learning-categories">
              {RESOURCE_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  className={`learning-cat-btn ${resourceTypeFilter === type ? 'learning-cat-btn--active' : ''}`}
                  onClick={() => setResourceTypeFilter(type)}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="learning-search">
              <Icon name="knowledge" size={14} />
              <input
                type="search"
                placeholder="Search lectures, decks, or study guides..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search study materials"
              />
            </div>
          </div>

          {/* Library Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--space-4)' }}>
            {filteredLibrary.map((item) => (
              <div
                key={item.id}
                style={{
                  background: 'var(--color-bg-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--space-5)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 'var(--space-3)',
                  boxShadow: 'var(--shadow-xs)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                    <Badge variant={item.type === 'Recorded Lecture' ? 'primary' : item.type === 'Presentation' ? 'secondary' : 'neutral'} size="sm">
                      {item.type}
                    </Badge>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                      ⏱ {item.format}
                    </span>
                  </div>

                  <h3 style={{ margin: '0 0 var(--space-2)', fontSize: 'var(--font-size-md)', fontWeight: 700, lineHeight: 1.4 }}>
                    {item.title}
                  </h3>

                  <p style={{ margin: '0 0 var(--space-3)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                    {item.description}
                  </p>

                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span>📖 Course: <strong>{item.course}</strong></span>
                    <span>👤 Uploaded by: <strong>{item.trainerName}</strong> · <em>{item.uploadedAt}</em></span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-2)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-3)' }}>
                  <Button variant="outline" size="sm" style={{ flex: 1 }} onClick={() => setSelectedResource(item)}>
                    {item.type === 'Recorded Lecture' ? '▶ Watch Video' : item.type === 'Presentation' ? '📑 View Slides' : '📄 Read Document'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Comprehensive Course Syllabus & Details Modal */}
      <Modal isOpen={!!selectedCourse} onClose={() => setSelectedCourse(null)} title={selectedCourse?.title || 'Course Details'} size="lg">
        {selectedCourse && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxHeight: '74vh', overflowY: 'auto', paddingRight: 4 }}>
            {/* Header badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
              <Badge variant="primary" size="sm">{selectedCourse.category || 'Professional'}</Badge>
              <Badge variant="neutral" size="sm">{selectedCourse.level || 'Intermediate'}</Badge>
              {selectedCourse.isTrainerAdded && (
                <Badge variant="secondary" size="sm">Trainer Custom Curriculum</Badge>
              )}
            </div>

            {/* Description */}
            <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)' }}>
              <h4 style={{ margin: '0 0 var(--space-2)', fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                About this Course
              </h4>
              <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                {selectedCourse.description || 'A comprehensive training curriculum designed to enhance practical competencies and professional effectiveness.'}
              </p>
            </div>

            {/* Metadata Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--space-3)', background: 'var(--color-bg-subtle)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-xs)' }}>
              <div>
                <span style={{ color: 'var(--color-text-muted)', display: 'block', marginBottom: 2 }}>Instructor</span>
                <strong>👤 {selectedCourse.trainerName || 'Assigned Instructor'}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--color-text-muted)', display: 'block', marginBottom: 2 }}>Target Competency</span>
                <strong>🎯 {selectedCourse.targetCompetency || 'Governance & Leadership'}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--color-text-muted)', display: 'block', marginBottom: 2 }}>Total Duration</span>
                <strong>⏱️ {selectedCourse.duration || '12 hours'}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--color-text-muted)', display: 'block', marginBottom: 2 }}>Enrolled Learners</span>
                <strong>👥 {selectedCourse.learners || 0} active / {selectedCourse.enrolled || 30} max</strong>
              </div>
            </div>

            {/* Prerequisites */}
            {selectedCourse.prerequisites && (
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                <strong>Prerequisites & Target Audience:</strong> {selectedCourse.prerequisites}
              </div>
            )}

            {/* Custom Modules Curriculum Breakdown */}
            <div>
              <h4 style={{ margin: 'var(--space-2) 0 var(--space-2)', fontSize: 'var(--font-size-sm)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)' }}>
                Curriculum Modules ({selectedCourse.modules?.length || selectedCourse.modulesCount || 2})
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {(selectedCourse.modules || [
                  { id: '1', title: 'Module 1: Foundations & Legal Frameworks', duration: '2.5 hrs', topics: 'Statutory basis and ethics' },
                  { id: '2', title: 'Module 2: Practical Implementation & Analysis', duration: '3.0 hrs', topics: 'Field case studies and execution' },
                ]).map((m, idx) => (
                  <div
                    key={m.id || idx}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      padding: 'var(--space-3) var(--space-4)',
                      background: 'var(--color-bg-surface)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-md)',
                      gap: 'var(--space-3)',
                    }}
                  >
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
                    </div>
                    <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', whiteSpace: 'nowrap', background: 'var(--color-bg-subtle)', padding: '3px 8px', borderRadius: 'var(--radius-sm)' }}>
                      ⏱️ {m.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', marginTop: 'var(--space-3)' }}>
              <Button variant="outline" size="sm" onClick={() => setSelectedCourse(null)}>Close</Button>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => {
                  const c = selectedCourse;
                  setSelectedCourse(null);
                  setFeedbackModalCourse(c);
                }}
              >
                ⭐ Give Course Feedback
              </button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => { handleEnroll(selectedCourse); setSelectedCourse(null); }}
              >
                {selectedCourse.isEnrolled ? 'Open Course Learning Space →' : 'Enroll in Course'}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* ── Trainee Course Feedback Modal ────────────────── */}
      <Modal
        isOpen={!!feedbackModalCourse}
        onClose={() => setFeedbackModalCourse(null)}
        title={`Course Feedback & Review — ${feedbackModalCourse?.title}`}
        size="md"
      >
        {feedbackModalCourse && (
          <form onSubmit={handleSubmitFeedback} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-xs)' }}>
              <strong>Instructor:</strong> {feedbackModalCourse.trainerName || 'Assigned Trainer'} · <strong>Category:</strong> {feedbackModalCourse.category}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 6 }}>
                Overall Course Rating
              </label>
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFeedbackRating(star)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                      fontSize: '24px',
                      color: star <= feedbackRating ? 'var(--color-warning, #F59E0B)' : 'var(--color-border)',
                      padding: 0,
                    }}
                  >
                    ★
                  </button>
                ))}
                <span style={{ alignSelf: 'center', fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-secondary)', marginLeft: 8 }}>
                  {feedbackRating} / 5 Stars
                </span>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Content Relevance & Applicability
              </label>
              <select
                value={feedbackRelevance}
                onChange={(e) => setFeedbackRelevance(e.target.value)}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)' }}
              >
                <option>Extremely Relevant to Public Administration</option>
                <option>Highly Relevant & Practical</option>
                <option>Moderately Relevant</option>
                <option>Needs Updated Case Studies</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Detailed Feedback & Recommendations <span style={{ color: 'var(--color-danger)' }}>*</span>
              </label>
              <textarea
                rows={3}
                required
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Share your thoughts on curriculum quality, clarity of modules, trainer delivery, and real-world applicability..."
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', resize: 'vertical' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)' }}>
              <Button variant="outline" size="sm" type="button" onClick={() => setFeedbackModalCourse(null)}>Cancel</Button>
              <Button variant="primary" size="sm" type="submit">Submit Trainee Feedback</Button>
            </div>
          </form>
        )}
      </Modal>

      {/* ── Library Resource Preview Modal ──────────────── */}
      <Modal
        isOpen={!!selectedResource}
        onClose={() => setSelectedResource(null)}
        title={selectedResource?.title || 'Resource Preview'}
        size="md"
      >
        {selectedResource && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <Badge variant="primary" size="sm">{selectedResource.type}</Badge>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>⏱ {selectedResource.format}</span>
              </div>
              <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                {selectedResource.description}
              </p>
            </div>

            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span>📖 <strong>Course:</strong> {selectedResource.course}</span>
              <span>👤 <strong>Uploaded By:</strong> {selectedResource.trainerName}</span>
              <span>🔗 <strong>Source:</strong> Verified Capacity Connect Academy Repository</span>
            </div>

            <div style={{ background: '#0F172A', color: '#fff', borderRadius: 'var(--radius-md)', padding: 'var(--space-6)', textAlign: 'center' }}>
              <span style={{ fontSize: '32px', display: 'block', marginBottom: 8 }}>
                {selectedResource.type === 'Recorded Lecture' ? '🎬' : selectedResource.type === 'Presentation' ? '📊' : '📑'}
              </span>
              <p style={{ margin: '0 0 var(--space-2)', fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>
                {selectedResource.title}
              </p>
              <span style={{ fontSize: '11px', color: '#94A3B8' }}>
                Securely streamable across authorized institutional devices
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)' }}>
              <Button variant="outline" size="sm" onClick={() => setSelectedResource(null)}>Close</Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  showToast(`Opened "${selectedResource.title}" in trainee study viewer!`);
                  setSelectedResource(null);
                }}
              >
                Access Resource File →
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default LearningPage;
