/**
 * knowledgeData.js — Mock data for the Knowledge Hub module.
 *
 * Structured for easy replacement with Spring Boot API responses.
 */

export const knowledgeCategories = [
  { id: 'all',             label: 'All',               count: 24 },
  { id: 'articles',        label: 'Articles',           count: 7  },
  { id: 'guidelines',      label: 'Guidelines',         count: 5  },
  { id: 'best-practices',  label: 'Best Practices',     count: 4  },
  { id: 'case-studies',    label: 'Case Studies',       count: 3  },
  { id: 'documents',       label: 'Documents',          count: 3  },
  { id: 'faqs',            label: 'FAQs',               count: 2  },
];

export const knowledgeResources = [
  // ── Featured ──────────────────────────────────────────
  {
    id: 'kr-1',
    title: 'Project Management Best Practices',
    type: 'Best Practices',
    category: 'best-practices',
    description:
      'Practical approaches for improving project planning and execution in public sector environments. Covers agile methodologies adapted for government workflows.',
    author: 'Rajesh Kumar',
    authorDept: 'Programme Management Office',
    date: '14 Aug 2026',
    readTime: '8 min read',
    views: 342,
    featured: true,
    tags: ['Project Management', 'Planning', 'Governance'],
    content: `
## Overview
This resource covers essential project management practices tailored for public sector organisations.

## Key Principles
1. **Define clear objectives** — Every project must begin with a well-defined scope and measurable outcomes.
2. **Risk management** — Identify risks early and maintain a risk register throughout the project lifecycle.
3. **Stakeholder communication** — Regular status updates to all stakeholders ensure alignment.
4. **Milestone tracking** — Break large deliverables into tracked milestones.
5. **Post-project review** — Document lessons learned and share them through the Knowledge Hub.

## Tools & Templates
- Project Charter Template
- Risk Register Template
- RACI Matrix Guide
- Status Report Template
    `,
  },
  {
    id: 'kr-2',
    title: 'Digital Governance Framework 2026',
    type: 'Guidelines',
    category: 'guidelines',
    description:
      'Comprehensive guidelines for digital transformation initiatives within public administration. Updated for 2026 compliance requirements.',
    author: 'Dr. Anita Desai',
    authorDept: 'Digital Services Division',
    date: '3 Aug 2026',
    readTime: '12 min read',
    views: 518,
    featured: true,
    tags: ['Digital Transformation', 'Governance', 'Policy'],
    content: `
## Introduction
The Digital Governance Framework 2026 sets out standards for all digital initiatives across public sector departments.

## Core Pillars
1. **Data Privacy & Security** — Compliance with national data protection regulations.
2. **Accessibility** — All digital services must meet WCAG 2.1 AA standards.
3. **Interoperability** — Systems must use open APIs for seamless data exchange.
4. **Sustainability** — Digital infrastructure should minimise environmental impact.

## Implementation Roadmap
Departments are expected to conduct self-assessments and submit digital maturity scorecards by Q4 2026.
    `,
  },
  {
    id: 'kr-3',
    title: 'Effective Stakeholder Engagement Strategies',
    type: 'Articles',
    category: 'articles',
    description:
      'Evidence-based strategies for engaging diverse stakeholders across policy development and program implementation cycles.',
    author: 'Sarah Williams',
    authorDept: 'Public Engagement Unit',
    date: '28 Jul 2026',
    readTime: '6 min read',
    views: 289,
    featured: true,
    tags: ['Communication', 'Stakeholder Management', 'Policy'],
    content: `
## Why Stakeholder Engagement Matters
Effective stakeholder engagement leads to better policy outcomes, greater public trust, and reduced implementation friction.

## The RACE Framework
- **Reach** — Identify all relevant stakeholders.
- **Act** — Create meaningful participation opportunities.
- **Convert** — Turn feedback into actionable decisions.
- **Engage** — Maintain ongoing dialogue throughout the lifecycle.
    `,
  },

  // ── Regular resources ────────────────────────────────
  {
    id: 'kr-4',
    title: 'Public Financial Management Guidelines',
    type: 'Guidelines',
    category: 'guidelines',
    description:
      'Step-by-step guidance on budget planning, expenditure tracking, and financial reporting for departmental officers.',
    author: 'Finance Division',
    authorDept: 'Ministry of Finance',
    date: '20 Jul 2026',
    readTime: '10 min read',
    views: 204,
    featured: false,
    tags: ['Finance', 'Budgeting', 'Compliance'],
    content: 'Detailed financial management guidance...',
  },
  {
    id: 'kr-5',
    title: 'Case Study: Smart City Implementation in Tier-2 Cities',
    type: 'Case Studies',
    category: 'case-studies',
    description:
      'Lessons from successful smart city deployments in three mid-sized Indian cities, covering technology, governance, and community integration.',
    author: 'Urban Development Team',
    authorDept: 'Smart Cities Mission',
    date: '15 Jul 2026',
    readTime: '15 min read',
    views: 432,
    featured: false,
    tags: ['Smart Cities', 'Technology', 'Urban Governance'],
    content: 'Detailed case study content...',
  },
  {
    id: 'kr-6',
    title: 'HR Policy Manual — Learning & Development',
    type: 'Documents',
    category: 'documents',
    description:
      'Official policy document governing learning entitlements, training nominations, and competency assessment procedures for all employees.',
    author: 'Human Resources Department',
    authorDept: 'HR Division',
    date: '1 Jul 2026',
    readTime: '20 min read',
    views: 158,
    featured: false,
    tags: ['HR Policy', 'Learning', 'Training'],
    content: 'Official HR policy document...',
  },
  {
    id: 'kr-7',
    title: 'Leadership in Crisis: Lessons from COVID-19 Response',
    type: 'Case Studies',
    category: 'case-studies',
    description:
      'Analysis of leadership approaches that proved effective during the pandemic, with frameworks applicable to future crisis management.',
    author: 'Dr. Priya Nair',
    authorDept: 'Leadership Development Centre',
    date: '25 Jun 2026',
    readTime: '11 min read',
    views: 678,
    featured: false,
    tags: ['Leadership', 'Crisis Management', 'Case Study'],
    content: 'Crisis leadership analysis...',
  },
  {
    id: 'kr-8',
    title: 'Data Privacy FAQs for Government Officers',
    type: 'FAQs',
    category: 'faqs',
    description:
      'Frequently asked questions about data handling responsibilities, citizen data privacy obligations, and breach reporting procedures.',
    author: 'Legal & Compliance Team',
    authorDept: 'Compliance Division',
    date: '10 Jun 2026',
    readTime: '5 min read',
    views: 321,
    featured: false,
    tags: ['Data Privacy', 'Compliance', 'Legal'],
    content: 'FAQ content on data privacy...',
  },
  {
    id: 'kr-9',
    title: 'Agile Project Management for Government Teams',
    type: 'Articles',
    category: 'articles',
    description:
      'How to adapt Agile methodologies to structured government environments without compromising accountability and audit requirements.',
    author: 'Innovation Lab',
    authorDept: 'Digital Transformation Office',
    date: '5 Jun 2026',
    readTime: '7 min read',
    views: 256,
    featured: false,
    tags: ['Agile', 'Project Management', 'Innovation'],
    content: 'Agile for government teams...',
  },
  {
    id: 'kr-10',
    title: 'Inclusive Workplace Best Practices',
    type: 'Best Practices',
    category: 'best-practices',
    description:
      'Practical guidance on building diverse and inclusive work environments that leverage talent across gender, ability, and background.',
    author: 'Diversity & Inclusion Team',
    authorDept: 'HR Division',
    date: '1 Jun 2026',
    readTime: '6 min read',
    views: 198,
    featured: false,
    tags: ['Diversity', 'Inclusion', 'HR'],
    content: 'Inclusive workplace guidance...',
  },
  {
    id: 'kr-11',
    title: 'Competency Framework Reference Guide',
    type: 'Documents',
    category: 'documents',
    description:
      'The official competency framework defining levels, descriptors, and assessment criteria for all roles within the organisation.',
    author: 'Learning & Development Team',
    authorDept: 'HR Division',
    date: '15 May 2026',
    readTime: '25 min read',
    views: 892,
    featured: false,
    tags: ['Competency', 'HR', 'Reference'],
    content: 'Competency framework reference...',
  },
  {
    id: 'kr-12',
    title: 'Annual Performance Review Guide',
    type: 'Guidelines',
    category: 'guidelines',
    description:
      'Guidelines for managers and employees on the annual performance review cycle, including self-assessment templates and rating scales.',
    author: 'Performance Management Team',
    authorDept: 'HR Division',
    date: '10 May 2026',
    readTime: '8 min read',
    views: 445,
    featured: false,
    tags: ['Performance', 'HR', 'Assessment'],
    content: 'Annual performance review guide...',
  },
];

export const typeVariantMap = {
  'Articles':       'primary',
  'Guidelines':     'secondary',
  'Best Practices': 'success',
  'Case Studies':   'warning',
  'Documents':      'neutral',
  'FAQs':           'danger',
};

export const getRelatedResources = (resourceId, count = 3) => {
  return knowledgeResources
    .filter((r) => r.id !== resourceId)
    .sort(() => 0.5 - Math.random())
    .slice(0, count);
};
