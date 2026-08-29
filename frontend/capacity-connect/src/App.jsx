/**
 * App.jsx — Capacity Connect Application Root
 *
 * Route structure:
 *   PUBLIC (no sidebar):
 *     /            → LandingPage
 *     /login       → LoginPage
 *
 *   LEARNER (AppLayout):
 *     /dashboard   → DashboardPage
 *     /learning    → LearningPage
 *     /training    → TrainingPage
 *     /competency  → CompetencyPage
 *     /knowledge   → KnowledgePage
 *     /assessments → AssessmentsPage
 *     /assessment/:id → AssessmentDetailPage
 *     /certificates → CertificatesPage
 *     /profile     → ProfilePage
 *     /settings    → SettingsPage
 *     /notifications → NotificationsPage
 *
 *   TRAINER (AppLayout):
 *     /trainer     → TrainerDashboardPage
 *
 *   ADMIN (AppLayout):
 *     /admin        → AdminDashboardPage
 *     /admin/users  → AdminUsersPage
 *     /admin/courses → AdminCoursesPage
 *     /admin/training → AdminTrainingPage
 *     /admin/reports  → AdminReportsPage
 */

import { Routes, Route } from 'react-router-dom';

// Layout
import AppLayout from './layouts/AppLayout';

// Public pages (no sidebar)
import LandingPage   from './pages/LandingPage';
import LoginPage     from './pages/LoginPage';

// Learner pages (AppLayout)
import DashboardPage     from './pages/DashboardPage';
import LearningPage      from './pages/LearningPage';
import TrainingPage      from './pages/TrainingPage';
import CompetencyPage    from './pages/CompetencyPage';
import KnowledgePage     from './pages/KnowledgePage';
import AssessmentsPage   from './pages/AssessmentsPage';
import AssessmentDetailPage from './pages/AssessmentDetailPage';
import CertificatesPage  from './pages/CertificatesPage';
import ProfilePage       from './pages/ProfilePage';
import SettingsPage      from './pages/SettingsPage';
import NotificationsPage from './pages/NotificationsPage';

// Trainer pages (AppLayout)
import TrainerDashboardPage from './pages/TrainerDashboardPage';

// Admin pages (AppLayout)
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminUsersPage     from './pages/AdminUsersPage';
import AdminCoursesPage   from './pages/AdminCoursesPage';
import AdminTrainingPage  from './pages/AdminTrainingPage';
import AdminReportsPage   from './pages/AdminReportsPage';

/**
 * InternalPage — wraps any internal page inside AppLayout.
 * Keeps route definitions clean; layout is applied here, not in each page.
 */
function InternalPage({ page: Page }) {
  return (
    <AppLayout>
      <Page />
    </AppLayout>
  );
}

function App() {
  return (
    <Routes>
      {/* ── Public routes (no sidebar) ── */}
      <Route path="/"      element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* ── Learner routes (AppLayout) ── */}
      <Route path="/dashboard"    element={<InternalPage page={DashboardPage} />} />
      <Route path="/learning"     element={<InternalPage page={LearningPage} />} />
      <Route path="/training"     element={<InternalPage page={TrainingPage} />} />
      <Route path="/competency"   element={<InternalPage page={CompetencyPage} />} />
      <Route path="/knowledge"    element={<InternalPage page={KnowledgePage} />} />
      <Route path="/assessments"  element={<InternalPage page={AssessmentsPage} />} />
      <Route path="/assessment/:id" element={<InternalPage page={AssessmentDetailPage} />} />
      <Route path="/certificates" element={<InternalPage page={CertificatesPage} />} />
      <Route path="/profile"      element={<InternalPage page={ProfilePage} />} />
      <Route path="/settings"     element={<InternalPage page={SettingsPage} />} />
      <Route path="/notifications" element={<InternalPage page={NotificationsPage} />} />

      {/* ── Trainer routes (AppLayout) ── */}
      <Route path="/trainer"           element={<InternalPage page={TrainerDashboardPage} />} />
      <Route path="/trainer/dashboard" element={<InternalPage page={TrainerDashboardPage} />} />

      {/* ── Admin routes (AppLayout) ── */}
      <Route path="/admin"           element={<InternalPage page={AdminDashboardPage} />} />
      <Route path="/admin/dashboard" element={<InternalPage page={AdminDashboardPage} />} />
      <Route path="/admin/users"     element={<InternalPage page={AdminUsersPage} />} />
      <Route path="/admin/courses"   element={<InternalPage page={AdminCoursesPage} />} />
      <Route path="/admin/training"  element={<InternalPage page={AdminTrainingPage} />} />
      <Route path="/admin/reports"   element={<InternalPage page={AdminReportsPage} />} />

      {/* ── 404 fallback ── */}
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}

export default App;
