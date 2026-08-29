import { useState, useMemo } from 'react';
import {
  knowledgeResources,
  knowledgeCategories,
  typeVariantMap,
  getRelatedResources,
} from '../data/knowledgeData';
import { PageHeader, Button, Badge, Modal } from '../components';
import Icon from '../components/Icon/Icon';
import './KnowledgePage.css';

/* ── Resource Card ────────────────────────────────────────── */
function ResourceCard({ resource, onView, featured }) {
  const typeVariant = typeVariantMap[resource.type] || 'neutral';
  return (
    <article
      className={`resource-card ${featured ? 'resource-card--featured' : ''}`}
      onClick={() => onView(resource)}
      aria-label={`Resource: ${resource.title}`}
    >
      <div className="resource-card__top">
        <Badge variant={typeVariant} size="sm">{resource.type}</Badge>
        {featured && <Badge variant="warning" size="sm">⭐ Featured</Badge>}
      </div>
      <h3 className="resource-card__title">{resource.title}</h3>
      <p className="resource-card__desc">{resource.description}</p>
      <div className="resource-card__meta">
        <span className="resource-card__author">By {resource.author}</span>
        <span>{resource.date} · {resource.readTime}</span>
      </div>
    </article>
  );
}

/* ── Resource Detail Modal ────────────────────────────────── */
function ResourceDetail({ resource, onClose }) {
  if (!resource) return null;
  const related = getRelatedResources(resource.id, 3);
  const typeVariant = typeVariantMap[resource.type] || 'neutral';

  return (
    <div className="resource-detail">
      <div className="resource-detail__meta-row">
        <Badge variant={typeVariant}>{resource.type}</Badge>
        <span className="resource-detail__info">By <span>{resource.author}</span></span>
        <span className="resource-detail__info">{resource.authorDept}</span>
        <span className="resource-detail__info">{resource.date}</span>
        <span className="resource-detail__info">{resource.readTime}</span>
        <span className="resource-detail__info">👁 {resource.views} views</span>
      </div>

      <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)' }}>
        {resource.description}
      </p>

      <div className="resource-detail__content">
        {resource.content.trim()}
      </div>

      <div className="resource-detail__related">
        <p className="resource-detail__related-title">Related Resources</p>
        <div className="resource-detail__related-grid">
          {related.map((r) => (
            <div key={r.id} className="resource-detail__related-item" onClick={() => onClose()}>
              <strong>{r.title}</strong>
              {r.type} · {r.readTime}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   KnowledgePage
   ══════════════════════════════════════════════════════════════ */
function KnowledgePage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery]       = useState('');
  const [selectedResource, setSelectedResource] = useState(null);
  const [shareModal, setShareModal]         = useState(false);
  const [shareForm, setShareForm]           = useState({ title: '', category: 'articles', type: 'Articles', description: '' });

  /* Filtered resources */
  const filtered = useMemo(() => {
    let results = knowledgeResources;
    if (activeCategory !== 'all') {
      results = results.filter((r) => r.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.author.toLowerCase().includes(q) ||
          r.type.toLowerCase().includes(q)
      );
    }
    return results;
  }, [activeCategory, searchQuery]);

  const featured = filtered.filter((r) => r.featured);
  const recent   = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
  const allFiltered = filtered;

  return (
    <div className="knowledge-page">
      <PageHeader
        title="Knowledge Hub"
        description="Discover, share, and learn from organisational knowledge, best practices, guidelines, and case studies."
        breadcrumb={[{ label: 'Knowledge Hub' }]}
        actions={
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShareModal(true)}
            leftIcon={<Icon name="lightbulb" size={14} />}
          >
            Share Knowledge
          </Button>
        }
      />

      {/* ── Search ──────────────────────────────────── */}
      <div className="knowledge-search-bar">
        <Icon name="knowledge" size={18} />
        <input
          type="search"
          placeholder="Search knowledge resources..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search knowledge resources"
          id="knowledge-search"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} aria-label="Clear search">
            <Icon name="close" size={14} />
          </button>
        )}
      </div>

      {/* ── Category Tabs ────────────────────────────── */}
      <div className="knowledge-categories" role="group" aria-label="Filter by category">
        {knowledgeCategories.map((cat) => (
          <button
            key={cat.id}
            className={`knowledge-cat-btn ${activeCategory === cat.id ? 'knowledge-cat-btn--active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
            aria-pressed={activeCategory === cat.id}
          >
            {cat.label}
            <span className="knowledge-cat-btn__count">({cat.count})</span>
          </button>
        ))}
      </div>

      {/* ── Featured Resources ────────────────────────── */}
      {featured.length > 0 && !searchQuery && activeCategory === 'all' && (
        <section className="knowledge-section" aria-labelledby="featured-heading">
          <div className="knowledge-section__header">
            <div>
              <h2 id="featured-heading" className="knowledge-section__title">⭐ Featured Resources</h2>
              <p className="knowledge-section__subtitle">Curated highlights from across the organisation</p>
            </div>
          </div>
          <div className="knowledge-featured-grid">
            {featured.map((r) => (
              <ResourceCard key={r.id} resource={r} featured onView={setSelectedResource} />
            ))}
          </div>
        </section>
      )}

      {/* ── Recent Resources ─────────────────────────── */}
      {!searchQuery && activeCategory === 'all' && (
        <section className="knowledge-section" aria-labelledby="recent-heading">
          <div className="knowledge-section__header">
            <div>
              <h2 id="recent-heading" className="knowledge-section__title">🕐 Recently Added</h2>
              <p className="knowledge-section__subtitle">Latest contributions from your colleagues</p>
            </div>
          </div>
          <div className="knowledge-resources-grid">
            {recent.map((r) => (
              <ResourceCard key={r.id} resource={r} onView={setSelectedResource} />
            ))}
          </div>
        </section>
      )}

      {/* ── All / Filtered Resources ─────────────────── */}
      <section className="knowledge-section" aria-labelledby="all-heading">
        <div className="knowledge-section__header">
          <div>
            <h2 id="all-heading" className="knowledge-section__title">
              {searchQuery ? `Search Results (${allFiltered.length})` : 'All Resources'}
            </h2>
            <p className="knowledge-section__subtitle">
              {allFiltered.length} resource{allFiltered.length !== 1 ? 's' : ''} available
            </p>
          </div>
        </div>
        {allFiltered.length === 0 ? (
          <div className="knowledge-no-results">
            <p>No resources found matching your search. Try different keywords or categories.</p>
          </div>
        ) : (
          <div className="knowledge-resources-grid">
            {allFiltered.map((r) => (
              <ResourceCard key={r.id} resource={r} onView={setSelectedResource} />
            ))}
          </div>
        )}
      </section>

      {/* ── Resource Detail Modal ─────────────────────── */}
      <Modal
        isOpen={!!selectedResource}
        onClose={() => setSelectedResource(null)}
        title={selectedResource?.title || ''}
        size="lg"
        footer={
          <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
            <Button variant="outline" size="sm" onClick={() => setSelectedResource(null)}>Close</Button>
            <Button variant="primary" size="sm">📥 Save Resource</Button>
          </div>
        }
      >
        <ResourceDetail resource={selectedResource} onClose={() => setSelectedResource(null)} />
      </Modal>

      {/* ── Share Knowledge Modal ─────────────────────── */}
      <Modal
        isOpen={shareModal}
        onClose={() => setShareModal(false)}
        title="Share Knowledge"
        size="md"
        footer={
          <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
            <Button variant="outline" size="sm" onClick={() => setShareModal(false)}>Cancel</Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setShareModal(false);
                setShareForm({ title: '', category: 'articles', type: 'Articles', description: '' });
              }}
            >
              Submit Resource
            </Button>
          </div>
        }
      >
        <div className="share-form">
          <div className="share-form__field">
            <label className="share-form__label" htmlFor="share-title">Title *</label>
            <input
              id="share-title"
              className="share-form__input"
              placeholder="Enter resource title"
              value={shareForm.title}
              onChange={(e) => setShareForm((p) => ({ ...p, title: e.target.value }))}
            />
          </div>
          <div className="share-form__field">
            <label className="share-form__label" htmlFor="share-type">Resource Type *</label>
            <select
              id="share-type"
              className="share-form__select"
              value={shareForm.type}
              onChange={(e) => setShareForm((p) => ({ ...p, type: e.target.value }))}
            >
              {['Articles', 'Guidelines', 'Best Practices', 'Case Studies', 'Documents', 'FAQs'].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="share-form__field">
            <label className="share-form__label" htmlFor="share-desc">Description *</label>
            <textarea
              id="share-desc"
              className="share-form__textarea"
              placeholder="Brief description of this resource..."
              value={shareForm.description}
              onChange={(e) => setShareForm((p) => ({ ...p, description: e.target.value }))}
            />
          </div>
          <p style={{ margin: 0, fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
            📋 Submissions are reviewed before publishing. Backend persistence will be enabled when Spring Boot integration is complete.
          </p>
        </div>
      </Modal>
    </div>
  );
}

export default KnowledgePage;
