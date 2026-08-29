import { useState } from 'react';
import { certificates, certificateOverview, gradeVariantMap } from '../data/certificateData';
import { useUser } from '../context/UserContext';
import { PageHeader, Button, Badge, Modal } from '../components';
import Icon from '../components/Icon/Icon';
import './CertificatesPage.css';

/* ── Certificate Preview (inside modal) ───────────────────── */
function CertificateDocument({ cert, learnerName }) {
  const gradeEmoji = cert.grade === 'Distinction' ? '🥇' : cert.grade === 'Merit' ? '🥈' : '🏅';
  return (
    <div className="cert-preview">
      <div className="cert-document" id="cert-print-area">
        {/* Header / Branding */}
        <div className="cert-document__header">
          <div className="cert-document__logo">
            Capacity<span>Connect</span>
          </div>
          <div className="cert-document__tagline">Digital Capacity Building & Learning Management Portal</div>
        </div>

        {/* Body */}
        <div className="cert-document__body">
          <p className="cert-document__presents">Proudly Presents This Certificate Of Completion</p>
          <div className="cert-document__medal">{gradeEmoji}</div>
          <p className="cert-document__certifies">This certifies that</p>
          <h2 className="cert-document__name">{learnerName}</h2>
          <p className="cert-document__for">has successfully completed</p>
          <h3 className="cert-document__course">{cert.course}</h3>

          <div className="cert-document__footer">
            <div className="cert-document__sig" style={{ textAlign: 'left' }}>
              <span className="cert-document__sig-name">Director of Learning</span>
              <span className="cert-document__sig-title">Capacity Connect Platform</span>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>
                {cert.issuedDate}
              </span>
            </div>

            <div className="cert-document__seal">
              <span style={{ fontSize: '1.2rem' }}>⭐</span>
              <span>CAPACITY</span>
              <span>CONNECT</span>
              <span>CERTIFIED</span>
            </div>

            <div className="cert-document__sig" style={{ textAlign: 'right' }}>
              <span className="cert-document__sig-name">{cert.issuedBy}</span>
              <span className="cert-document__sig-title">{cert.issuingDept}</span>
              <Badge variant={gradeVariantMap[cert.grade]} size="sm" style={{ marginTop: 4 }}>
                {cert.grade}
              </Badge>
            </div>
          </div>
        </div>

        <div className="cert-document__id-strip">
          Certificate ID: {cert.credentialId} · Score: {cert.score}% · Duration: {cert.duration}
        </div>
      </div>

      {/* Print action */}
      <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          🖨 Print Certificate
        </Button>
        <p style={{ margin: 0, fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', alignSelf: 'center' }}>
          This is a frontend preview. Backend-generated certificates will include official signatures and QR codes.
        </p>
      </div>
    </div>
  );
}

/* ── Certificate Card ─────────────────────────────────────── */
function CertCard({ cert, onView }) {
  const gradeEmoji = cert.grade === 'Distinction' ? '🥇' : cert.grade === 'Merit' ? '🥈' : '🏅';
  return (
    <div className="cert-card">
      <div className="cert-card__banner">
        <span className="cert-card__medal">{gradeEmoji}</span>
        <div>
          <h3 className="cert-card__banner-title">{cert.title}</h3>
          <p className="cert-card__banner-sub">{cert.courseType}</p>
        </div>
      </div>

      <div className="cert-card__body">
        <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: 'var(--line-height-snug)' }}>
          {cert.course}
        </p>

        <div className="cert-card__meta">
          <div className="cert-card__meta-row">
            <span>Completed</span>
            <span>{cert.completionDate}</span>
          </div>
          <div className="cert-card__meta-row">
            <span>Score</span>
            <span>{cert.score}%</span>
          </div>
          <div className="cert-card__meta-row">
            <span>Issued by</span>
            <span>{cert.issuingDept}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant={gradeVariantMap[cert.grade]} size="sm">{cert.grade}</Badge>
          <Badge variant="neutral" size="sm" dot>{cert.status}</Badge>
        </div>

        <span className="cert-card__id">{cert.credentialId}</span>
      </div>

      <div className="cert-card__actions">
        <Button variant="primary" size="sm" fullWidth onClick={() => onView(cert)}>
          View Certificate
        </Button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   CertificatesPage
   ══════════════════════════════════════════════════════════════ */
function CertificatesPage() {
  const { user } = useUser();
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <div className="certificates-page">
      <PageHeader
        title="My Certificates"
        description="View and download your earned certificates. Each certificate validates your learning achievements."
        breadcrumb={[{ label: 'Certificates' }]}
      />

      {/* Overview */}
      <section className="certificates-overview" aria-label="Certificate statistics">
        {[
          { label: 'Total Certificates', value: certificateOverview.total,         icon: 'assessment', cls: 'amber'  },
          { label: 'Earned This Year',   value: certificateOverview.thisYear,       icon: 'chart',      cls: 'blue'   },
          { label: 'Recently Earned',    value: certificateOverview.recentlyEarned, icon: 'check',      cls: 'violet' },
        ].map((s) => (
          <div key={s.label} className="cert-stat">
            <div className={`cert-stat__icon cert-stat__icon--${s.cls}`}>
              <Icon name={s.icon} size={22} />
            </div>
            <div>
              <div className="cert-stat__val">{s.value}</div>
              <div className="cert-stat__label">{s.label}</div>
            </div>
          </div>
        ))}
      </section>

      {/* Certificate Cards */}
      <section aria-labelledby="certs-heading">
        <div style={{ marginBottom: 'var(--space-5)' }}>
          <h2 id="certs-heading" style={{ fontSize: 'var(--font-size-lg)', fontWeight: 700, margin: 0 }}>
            Earned Certificates
          </h2>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', margin: 'var(--space-1) 0 0' }}>
            {certificates.length} certificate{certificates.length !== 1 ? 's' : ''} in your portfolio
          </p>
        </div>
        <div className="certificates-grid">
          {certificates.map((cert) => (
            <CertCard key={cert.id} cert={cert} onView={setSelectedCert} />
          ))}
        </div>
      </section>

      {/* Certificate Detail Modal */}
      <Modal
        isOpen={!!selectedCert}
        onClose={() => setSelectedCert(null)}
        title="Certificate Preview"
        size="lg"
        footer={
          <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
            <Button variant="outline" size="sm" onClick={() => setSelectedCert(null)}>Close</Button>
            <Button variant="primary" size="sm" onClick={() => window.print()}>🖨 Print</Button>
          </div>
        }
      >
        {selectedCert && (
          <CertificateDocument
            cert={selectedCert}
            learnerName={user?.name || 'Alex Johnson'}
          />
        )}
      </Modal>
    </div>
  );
}

export default CertificatesPage;
