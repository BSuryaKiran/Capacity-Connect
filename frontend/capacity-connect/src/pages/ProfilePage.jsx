import { useState } from 'react';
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
import { profileData as initialProfileData } from '../data/profileData';
import { useUser } from '../context/UserContext';
import './ProfilePage.css';

function ProfilePage() {
  const navigate = useNavigate();
  const { user: profile, updateUser } = useUser();

  // Modal open states
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);

  // Form edit states
  const [formFields, setFormFields] = useState({
    name: profile.name,
    email: profile.email,
    phone: profile.phone,
    department: profile.department,
    organization: profile.organization,
  });

  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleEditClick = () => {
    setFormFields({
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      department: profile.department,
      organization: profile.organization,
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

  return (
    <div className="profile-container">
      {/* ── Page Header ── */}
      <PageHeader
        title="My Profile"
        description="View your digital identity, certifications, and skill metrics."
        breadcrumb={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Profile' }]}
      />

      {/* ── 1. Profile Header / Banner Card ── */}
      <div className="profile-header-card">
        <div className="profile-header-card__avatar-wrapper">
          <Avatar
            size="xl"
            name={profile.name}
            src={profile.avatarUrl}
            status="online"
          />
        </div>
        <div className="profile-header-card__info">
          <h2 className="profile-header-card__name">{profile.name}</h2>
          <div className="profile-header-card__meta">
            <span className="profile-header-card__meta-item">
              <Icon name="briefcase" size={16} />
              {profile.role}
            </span>
            <span className="profile-header-card__meta-item">
              <Icon name="users" size={16} />
              {profile.department}
            </span>
            <span className="profile-header-card__meta-item">
              <Icon name="target" size={16} />
              {profile.organization}
            </span>
          </div>
        </div>
        <div className="profile-header-card__actions">
          <Button variant="secondary" size="sm" onClick={handleEditClick} leftIcon={<Icon name="settings" size={16} />}>
            Edit Profile
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate('/dashboard')} leftIcon={<Icon name="dashboard" size={16} />}>
            Dashboard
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
              <span className="profile-info-item__value">{profile.name}</span>
            </div>
            <div className="profile-info-item">
              <span className="profile-info-item__label">Email Address</span>
              <span className="profile-info-item__value">{profile.email}</span>
            </div>
            <div className="profile-info-item">
              <span className="profile-info-item__label">Contact Number</span>
              <span className="profile-info-item__value">{profile.phone}</span>
            </div>
            <div className="profile-info-item">
              <span className="profile-info-item__label">Department</span>
              <span className="profile-info-item__value">{profile.department}</span>
            </div>
            <div className="profile-info-item">
              <span className="profile-info-item__label">Organization</span>
              <span className="profile-info-item__value">{profile.organization}</span>
            </div>
            <div className="profile-info-item">
              <span className="profile-info-item__label">Portal Role</span>
              <span className="profile-info-item__value">
                <Badge variant="primary">{profile.role}</Badge>
              </span>
            </div>
          </div>
        </section>

        {/* Learning Summary */}
        <section className="profile-card" aria-labelledby="learning-summary-heading">
          <div className="profile-card__title-row">
            <h3 id="learning-summary-heading" className="profile-card__title">
              <Icon name="learning" size={20} />
              Learning Summary
            </h3>
          </div>
          <div className="profile-stats-grid">
            <div className="profile-stat-box profile-stat-box--highlight">
              <span className="profile-stat-box__value">72%</span>
              <span className="profile-stat-box__label">Overall Learning Progress</span>
            </div>
            <div className="profile-stat-box">
              <span className="profile-stat-box__value">8</span>
              <span className="profile-stat-box__label">Enrolled Courses</span>
            </div>
            <div className="profile-stat-box">
              <span className="profile-stat-box__value">5</span>
              <span className="profile-stat-box__label">Courses Completed</span>
            </div>
            <div className="profile-stat-box">
              <span className="profile-stat-box__value">3</span>
              <span className="profile-stat-box__label">In Progress</span>
            </div>
            <div className="profile-stat-box">
              <span className="profile-stat-box__value">2</span>
              <span className="profile-stat-box__label">Certificates Earned</span>
            </div>
          </div>
        </section>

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
          <div className="profile-skills-list">
            {profile.skills.map((skill) => (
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
        </section>

        {/* Certificates Preview */}
        <section className="profile-card" aria-labelledby="certs-heading">
          <div className="profile-card__title-row">
            <h3 id="certs-heading" className="profile-card__title">
              <Icon name="assessment" size={20} />
              Certificates
            </h3>
          </div>
          <div className="profile-certs-list">
            {profile.certificates.map((cert) => (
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
        </section>
      </div>

      {/* ── Edit Profile Modal ── */}
      <Modal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Profile Information"
        size="md"
      >
        {saveSuccess ? (
          <div className="alert alert--success" style={{ textAlign: 'center', padding: 'var(--space-6) 0' }}>
            <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: 'var(--space-2)' }}>✓</span>
            <strong>Profile Updated Successfully!</strong>
            <p style={{ margin: '4px 0 0', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
              Updates applied locally for demo simulation.
            </p>
          </div>
        ) : (
          <form className="edit-profile-form" onSubmit={handleSave}>
            <div className="edit-profile-form__grid">
              <div className="form-group">
                <label className="form-label" htmlFor="edit-name">Full Name</label>
                <input
                  type="text"
                  id="edit-name"
                  name="name"
                  className="form-input"
                  value={formFields.name}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="edit-email">Email Address</label>
                <input
                  type="email"
                  id="edit-email"
                  name="email"
                  className="form-input"
                  value={formFields.email}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="edit-phone">Contact Number</label>
                <input
                  type="text"
                  id="edit-phone"
                  name="phone"
                  className="form-input"
                  value={formFields.phone}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="edit-dept">Department</label>
                <input
                  type="text"
                  id="edit-dept"
                  name="department"
                  className="form-input"
                  value={formFields.department}
                  onChange={handleFormChange}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="edit-org">Organization</label>
              <input
                type="text"
                id="edit-org"
                name="organization"
                className="form-input"
                value={formFields.organization}
                onChange={handleFormChange}
                required
              />
            </div>
            <div className="edit-profile-form__actions">
              <Button variant="ghost" onClick={() => setEditModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Save Changes
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* ── Certificate Preview Modal ── */}
      <Modal
        isOpen={certModalOpen}
        onClose={() => setCertModalOpen(false)}
        title="Certificate View"
        size="lg"
      >
        {selectedCert && (
          <div className="cert-preview-wrapper">
            <div className="cert-preview-card">
              <div className="cert-preview-card__seal" aria-hidden="true">🏅</div>
              <h4 className="cert-preview-card__title">Certificate of Completion</h4>
              <p className="cert-preview-card__presented">This is proudly presented to</p>
              <span className="cert-preview-card__name">{profile.name}</span>
              <p className="cert-preview-card__desc">
                for successfully fulfilling all curriculum requirements and passing assessments for the
                course <strong>{selectedCert.title}</strong> on the Capacity Connect Digital Learning portal.
              </p>
              <div className="cert-preview-card__footer">
                <div>
                  <strong>DATE COMPLETED</strong>
                  <div>{selectedCert.completedDate}</div>
                </div>
                <div>
                  <strong>CREDENTIAL ID</strong>
                  <div>{selectedCert.credentialId || 'CC-PRE-9921'}</div>
                </div>
                <div>
                  <strong>AUTHORIZED SIGNATORY</strong>
                  <div>Capacity Connect Board</div>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-4)', gap: 'var(--space-2)' }}>
              <Button variant="outline" size="sm" onClick={() => alert('PDF Download is not connected. This action will be wired to the Spring Boot file generation service in a future integration step.')}>
                Download PDF
              </Button>
              <Button variant="primary" size="sm" onClick={() => setCertModalOpen(false)}>
                Close Preview
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default ProfilePage;
