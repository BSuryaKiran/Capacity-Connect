import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  PageHeader,
  Avatar,
  Icon,
  Button,
  ProgressBar,
  Badge,
  Modal,
} from '../components';
import { useUser } from '../context/UserContext';
import {
  getLearnerDashboardData,
  getTrainerCourses,
  getAllTrainings,
} from '../services/storageService';
import './ProfilePage.css';

function ProfilePage() {
  const navigate = useNavigate();
  const { user: rawProfile, updateUser, getRoleDashboard } = useUser();

  const profile = rawProfile || {};
  const isTrainer = (profile.role || '').toLowerCase() === 'trainer';

  // Modal open states
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);

  // Form edit states
  const [formFields, setFormFields] = useState({
    name: profile.name || '',
    email: profile.email || '',
    phone: profile.phone || '+91 98765 00000',
    department: profile.department || 'Public Administration',
    organization: profile.organization || 'Capacity Connect Portal',
    qualifications: profile.qualifications || 'Bachelor of Arts in Public Governance & Administration',
    workExperience: profile.workExperience || '3 years Public Policy Analyst & Civil Service Administration',
    interests: profile.interests || 'Digital Governance, Public Finance, Policy Formulation, Leadership',
  });

  const [saveSuccess, setSaveSuccess] = useState(false);

  // Dynamic Learner or Trainer data
  const learnerData = useMemo(() => {
    return getLearnerDashboardData(profile);
  }, [profile]);

  const trainerCourses = useMemo(() => {
    return getTrainerCourses(profile);
  }, [profile]);

  const trainerSessions = useMemo(() => {
    return getAllTrainings();
  }, []);

  const skills = Array.isArray(profile.skills) ? profile.skills : [];
  const certificates = Array.isArray(profile.certificates) ? profile.certificates : [];

  const handleEditClick = () => {
    setFormFields({
      name: profile.name || '',
      email: profile.email || '',
      phone: profile.phone || '+91 98765 00000',
      department: profile.department || 'Public Administration',
      organization: profile.organization || 'Capacity Connect Portal',
      qualifications: profile.qualifications || 'Bachelor of Arts in Public Governance & Administration',
      workExperience: profile.workExperience || '3 years Public Policy Analyst & Civil Service Administration',
      interests: profile.interests || 'Digital Governance, Public Finance, Policy Formulation, Leadership',
    });
    setSaveSuccess(false);
    setEditModalOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateUser({
      name: formFields.name,
      email: formFields.email,
      phone: formFields.phone,
      department: formFields.department,
      organization: formFields.organization,
      qualifications: formFields.qualifications,
      workExperience: formFields.workExperience,
      interests: formFields.interests,
    });
    setSaveSuccess(true);
    setTimeout(() => {
      setEditModalOpen(false);
      setSaveSuccess(false);
    }, 1200);
  };

  const handleViewCertClick = (cert) => {
    setSelectedCert(cert);
    setCertModalOpen(true);
  };

  const dashboardUrl = getRoleDashboard(profile.role);

  return (
    <div className="profile-container">
      {/* ── Page Header ── */}
      <PageHeader
        title="My Profile"
        description="View your digital identity, certifications, and institutional capacity metrics."
        breadcrumb={[{ label: 'Dashboard', to: dashboardUrl }, { label: 'Profile' }]}
      />

      {/* ── 1. Profile Header / Banner Card ── */}
      <div className="profile-header-card">
        <div className="profile-header-card__avatar-wrapper">
          <Avatar
            size="xl"
            name={profile.name || 'User'}
            src={profile.avatarUrl}
            status="online"
          />
        </div>
        <div className="profile-header-card__info">
          <h2 className="profile-header-card__name">{profile.name || 'Portal User'}</h2>
          <div className="profile-header-card__meta">
            <span className="profile-header-card__meta-item">
              <Icon name="briefcase" size={16} />
              {profile.role || 'Learner'}
            </span>
            <span className="profile-header-card__meta-item">
              <Icon name="users" size={16} />
              {profile.department || 'Public Administration'}
            </span>
            <span className="profile-header-card__meta-item">
              <Icon name="target" size={16} />
              {profile.organization || 'Capacity Connect Portal'}
            </span>
          </div>
        </div>
        <div className="profile-header-card__actions">
          <Button variant="secondary" size="sm" onClick={handleEditClick} leftIcon={<Icon name="settings" size={16} />}>
            Edit Profile
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate(dashboardUrl)} leftIcon={<Icon name="dashboard" size={16} />}>
            My Dashboard
          </Button>
        </div>
      </div>

      {/* ── 2. Grid Sections ── */}
      <div className="profile-grid">
        {/* Personal Information */}
        <section className="profile-card" aria-labelledby="personal-info-heading">
          <div className="profile-card__title-row">
            <h3 id="personal-info-heading" className="profile-card__title">
              <Icon name="profile" size={20} />
              Personal Information
            </h3>
          </div>
          <div className="profile-info-grid">
            <div className="profile-info-item">
              <span className="profile-info-item__label">Full Name</span>
              <span className="profile-info-item__value">{profile.name || 'N/A'}</span>
            </div>
            <div className="profile-info-item">
              <span className="profile-info-item__label">Email Address</span>
              <span className="profile-info-item__value">{profile.email || 'N/A'}</span>
            </div>
            <div className="profile-info-item">
              <span className="profile-info-item__label">Contact Number</span>
              <span className="profile-info-item__value">{profile.phone || '+91 98765 00000'}</span>
            </div>
            <div className="profile-info-item">
              <span className="profile-info-item__label">Department</span>
              <span className="profile-info-item__value">{profile.department || 'Public Administration'}</span>
            </div>
            <div className="profile-info-item">
              <span className="profile-info-item__label">Organization</span>
              <span className="profile-info-item__value">{profile.organization || 'Capacity Connect Portal'}</span>
            </div>
            <div className="profile-info-item">
              <span className="profile-info-item__label">Portal Role</span>
              <span className="profile-info-item__value">
                <Badge variant={isTrainer ? 'secondary' : 'primary'}>{profile.role || 'Learner'}</Badge>
              </span>
            </div>
            <div className="profile-info-item" style={{ gridColumn: '1 / -1' }}>
              <span className="profile-info-item__label">🎓 Academic Qualifications</span>
              <span className="profile-info-item__value" style={{ fontWeight: 600 }}>{profile.qualifications || 'Bachelor of Arts in Public Governance & Administration'}</span>
            </div>
            <div className="profile-info-item" style={{ gridColumn: '1 / -1' }}>
              <span className="profile-info-item__label">💼 Work Experience</span>
              <span className="profile-info-item__value">{profile.workExperience || '3 years Public Policy Analyst & Civil Service Administration'}</span>
            </div>
            <div className="profile-info-item" style={{ gridColumn: '1 / -1' }}>
              <span className="profile-info-item__label">🎯 Professional Interests & Focus Areas</span>
              <span className="profile-info-item__value" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{profile.interests || 'Digital Governance, Public Finance, Policy Formulation, Leadership'}</span>
            </div>
          </div>
        </section>

        {/* Learning / Trainer Summary */}
        {isTrainer ? (
          <section className="profile-card" aria-labelledby="learning-summary-heading">
            <div className="profile-card__title-row">
              <h3 id="learning-summary-heading" className="profile-card__title">
                <Icon name="training" size={20} />
                Trainer Portfolio & Activity
              </h3>
            </div>
            <div className="profile-stats-grid">
              <div className="profile-stat-box profile-stat-box--highlight">
                <span className="profile-stat-box__value">4.9 ★</span>
                <span className="profile-stat-box__label">Overall Rating</span>
              </div>
              <div className="profile-stat-box">
                <span className="profile-stat-box__value">{trainerCourses.length}</span>
                <span className="profile-stat-box__label">Courses Authored</span>
              </div>
              <div className="profile-stat-box">
                <span className="profile-stat-box__value">{trainerSessions.length}</span>
                <span className="profile-stat-box__label">Workshops Scheduled</span>
              </div>
              <div className="profile-stat-box">
                <span className="profile-stat-box__value">
                  {trainerCourses.reduce((acc, c) => acc + (c.learners || 0), 0) || 28}
                </span>
                <span className="profile-stat-box__label">Active Enrollees</span>
              </div>
              <div className="profile-stat-box">
                <span className="profile-stat-box__value">96%</span>
                <span className="profile-stat-box__label">Pass Rate</span>
              </div>
            </div>
          </section>
        ) : (
          <section className="profile-card" aria-labelledby="learning-summary-heading">
            <div className="profile-card__title-row">
              <h3 id="learning-summary-heading" className="profile-card__title">
                <Icon name="learning" size={20} />
                Learning Summary
              </h3>
            </div>
            <div className="profile-stats-grid">
              <div className="profile-stat-box profile-stat-box--highlight">
                <span className="profile-stat-box__value">{learnerData.overallProgress.percentage}%</span>
                <span className="profile-stat-box__label">Overall Learning Progress</span>
              </div>
              <div className="profile-stat-box">
                <span className="profile-stat-box__value">
                  {learnerData.stats.find((s) => s.id === 'enrolled')?.value || 0}
                </span>
                <span className="profile-stat-box__label">Enrolled Courses</span>
              </div>
              <div className="profile-stat-box">
                <span className="profile-stat-box__value">
                  {learnerData.stats.find((s) => s.id === 'completed')?.value || 0}
                </span>
                <span className="profile-stat-box__label">Courses Completed</span>
              </div>
              <div className="profile-stat-box">
                <span className="profile-stat-box__value">{learnerData.overallProgress.hoursLearned || 0}h</span>
                <span className="profile-stat-box__label">Hours Learned</span>
              </div>
              <div className="profile-stat-box">
                <span className="profile-stat-box__value">
                  {learnerData.stats.find((s) => s.id === 'certificates')?.value || 0}
                </span>
                <span className="profile-stat-box__label">Certificates Earned</span>
              </div>
            </div>
          </section>
        )}

        {/* Skills & Competencies */}
        <section className="profile-card" aria-labelledby="skills-heading">
          <div className="profile-card__title-row">
            <h3 id="skills-heading" className="profile-card__title">
              <Icon name="competency" size={20} />
              Skills & Competencies
            </h3>
            <Link to="/competency" className="btn btn--ghost btn--sm" style={{ textDecoration: 'none' }}>
              View All Competencies →
            </Link>
          </div>
          {skills.length === 0 ? (
            <div style={{
              background: 'var(--color-bg-subtle)',
              border: '1px dashed var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-6)',
              textAlign: 'center',
              color: 'var(--color-text-muted)',
              fontSize: 'var(--font-size-sm)',
            }}>
              No assessed skills recorded yet. As you complete courses and evaluations, your competency profile will populate here.
            </div>
          ) : (
            <div className="profile-skills-list">
              {skills.map((skill) => (
                <div key={skill.id} className="profile-skill-item">
                  <div className="profile-skill-item__header">
                    <span className="profile-skill-item__name">{skill.name}</span>
                    <div className="profile-skill-item__badge-group">
                      <Badge variant={skill.score >= 75 ? 'success' : 'warning'}>
                        {skill.level}
                      </Badge>
                      <span className="profile-skill-item__score">{skill.score}%</span>
                    </div>
                  </div>
                  <ProgressBar value={skill.score} height={8} />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Certificates Preview */}
        <section className="profile-card" aria-labelledby="certs-heading">
          <div className="profile-card__title-row">
            <h3 id="certs-heading" className="profile-card__title">
              <Icon name="assessment" size={20} />
              Certificates & Credentials
            </h3>
          </div>
          {certificates.length === 0 ? (
            <div style={{
              background: 'var(--color-bg-subtle)',
              border: '1px dashed var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-6)',
              textAlign: 'center',
              color: 'var(--color-text-muted)',
              fontSize: 'var(--font-size-sm)',
            }}>
              No certificates earned yet. Complete enrolled courses and assessments to earn verifiable credentials.
            </div>
          ) : (
            <div className="profile-certs-list">
              {certificates.map((cert) => (
                <div key={cert.id} className="profile-cert-item">
                  <div className="profile-cert-item__icon-wrapper">
                    <Icon name="assessment" size={20} />
                  </div>
                  <div className="profile-cert-item__info">
                    <h4 className="profile-cert-item__title">{cert.title}</h4>
                    <span className="profile-cert-item__date">Completed: {cert.completedDate}</span>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleViewCertClick(cert)}>
                    View Certificate
                  </Button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* ── Edit Profile Modal ── */}
      <Modal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Personal Information"
        size="md"
      >
        <form onSubmit={handleSave} className="profile-edit-form">
          {saveSuccess && (
            <div className="profile-edit-alert" role="alert">
              <Icon name="check" size={16} />
              Profile details updated successfully!
            </div>
          )}

          <div className="profile-edit-field">
            <label htmlFor="name" className="profile-edit-label">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formFields.name}
              onChange={handleFormChange}
              className="profile-edit-input"
              required
            />
          </div>

          <div className="profile-edit-field">
            <label htmlFor="email" className="profile-edit-label">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formFields.email}
              onChange={handleFormChange}
              className="profile-edit-input"
              required
            />
          </div>

          <div className="profile-edit-field">
            <label htmlFor="phone" className="profile-edit-label">Contact Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formFields.phone}
              onChange={handleFormChange}
              className="profile-edit-input"
            />
          </div>

          <div className="profile-edit-field">
            <label htmlFor="department" className="profile-edit-label">Department</label>
            <input
              type="text"
              id="department"
              name="department"
              value={formFields.department}
              onChange={handleFormChange}
              className="profile-edit-input"
            />
          </div>

          <div className="profile-edit-field">
            <label htmlFor="organization" className="profile-edit-label">Organization</label>
            <input
              type="text"
              id="organization"
              name="organization"
              value={formFields.organization}
              onChange={handleFormChange}
              className="profile-edit-input"
            />
          </div>

          <div className="profile-edit-field">
            <label htmlFor="qualifications" className="profile-edit-label">Academic Qualifications & Degrees</label>
            <input
              type="text"
              id="qualifications"
              name="qualifications"
              value={formFields.qualifications}
              onChange={handleFormChange}
              placeholder="e.g. Master of Public Administration, B.A. Political Science"
              className="profile-edit-input"
            />
          </div>

          <div className="profile-edit-field">
            <label htmlFor="workExperience" className="profile-edit-label">Work Experience</label>
            <input
              type="text"
              id="workExperience"
              name="workExperience"
              value={formFields.workExperience}
              onChange={handleFormChange}
              placeholder="e.g. 4 years Administrative Officer, Ministry of Governance"
              className="profile-edit-input"
            />
          </div>

          <div className="profile-edit-field">
            <label htmlFor="interests" className="profile-edit-label">Professional Interests & Learning Goals</label>
            <input
              type="text"
              id="interests"
              name="interests"
              value={formFields.interests}
              onChange={handleFormChange}
              placeholder="e.g. Digital Transformation, Policy Analysis, Leadership"
              className="profile-edit-input"
            />
          </div>

          <div className="profile-edit-actions">
            <Button type="button" variant="outline" size="sm" onClick={() => setEditModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" leftIcon={<Icon name="check" size={16} />}>
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      {/* ── View Certificate Modal ── */}
      <Modal
        isOpen={certModalOpen}
        onClose={() => setCertModalOpen(false)}
        title="Certificate of Achievement"
        size="md"
      >
        {selectedCert && (
          <div className="profile-cert-modal">
            <div className="profile-cert-modal__badge">
              <Icon name="assessment" size={40} />
            </div>
            <h3 className="profile-cert-modal__title">{selectedCert.title}</h3>
            <p className="profile-cert-modal__desc">
              This certifies that <strong>{profile.name}</strong> has successfully satisfied all capacity building requirements and assessment criteria.
            </p>
            <div className="profile-cert-modal__meta">
              <span>Date Completed: <strong>{selectedCert.completedDate}</strong></span>
              <span>Credential ID: <strong>{selectedCert.credentialId || 'CC-VERIFIED-2026'}</strong></span>
            </div>
            <div className="profile-cert-modal__actions">
              <Button variant="primary" size="sm" leftIcon={<Icon name="download" size={16} />}>
                Download PDF
              </Button>
              <Button variant="outline" size="sm" onClick={() => setCertModalOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default ProfilePage;
