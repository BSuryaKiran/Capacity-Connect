/**
 * App.jsx — Capacity Connect Application Root
 *
 * Step 3: Routing and Layout
 *
 * Route structure:
 *   /            → LandingPage   (public, no sidebar)
 *   /login       → LoginPage     (public, no sidebar)
 *   /dashboard   → DashboardPage (internal, AppLayout)
 *   /learning    → LearningPage  (internal, AppLayout)
 *   /training    → TrainingPage  (internal, AppLayout)
 *   /competency  → CompetencyPage(internal, AppLayout)
 *   /knowledge   → KnowledgePage (internal, AppLayout)
 *   /profile     → ProfilePage   (internal, AppLayout)
 *   /settings    → SettingsPage  (internal, AppLayout)
 */

import { Routes, Route } from 'react-router-dom';

// Layout
import AppLayout from './layouts/AppLayout';

// Public pages (no sidebar)
import LandingPage   from './pages/LandingPage';
import LoginPage     from './pages/LoginPage';

// Internal pages (inside AppLayout)
import DashboardPage  from './pages/DashboardPage';
import LearningPage   from './pages/LearningPage';
import TrainingPage   from './pages/TrainingPage';
import CompetencyPage from './pages/CompetencyPage';
import KnowledgePage  from './pages/KnowledgePage';
import ProfilePage    from './pages/ProfilePage';
import SettingsPage   from './pages/SettingsPage';
import NotificationsPage from './pages/NotificationsPage';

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

      {/* ── Internal routes (AppLayout: navbar + sidebar) ── */}
      <Route path="/dashboard"  element={<InternalPage page={DashboardPage} />} />
      <Route path="/learning"   element={<InternalPage page={LearningPage} />} />
      <Route path="/training"   element={<InternalPage page={TrainingPage} />} />
      <Route path="/competency" element={<InternalPage page={CompetencyPage} />} />
      <Route path="/knowledge"  element={<InternalPage page={KnowledgePage} />} />
      <Route path="/profile"    element={<InternalPage page={ProfilePage} />} />
      <Route path="/settings"   element={<InternalPage page={SettingsPage} />} />
      <Route path="/notifications" element={<InternalPage page={NotificationsPage} />} />

      {/* ── 404 fallback ── */}
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}

export default App;
