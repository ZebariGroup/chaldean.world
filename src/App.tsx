import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Suspense, lazy, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { ProgressProvider } from './context/ProgressContext';
import Layout from './components/Layout';
import Kiosk from './pages/Kiosk';

const Home = lazy(() => import('./pages/Home'));
const Lessons = lazy(() => import('./pages/Lessons'));
const LessonRunner = lazy(() => import('./pages/LessonRunner'));
const Dictionary = lazy(() => import('./pages/Dictionary'));
const Translator = lazy(() => import('./pages/Translator'));
const Practice = lazy(() => import('./pages/Practice'));
const Review = lazy(() => import('./pages/Review'));
const ScriptAcademy = lazy(() => import('./pages/ScriptAcademy'));
const Studio = lazy(() => import('./pages/Studio'));
const Account = lazy(() => import('./pages/Account'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="max-w-3xl mx-auto px-4 py-20 text-center text-ink-500 dark:text-parchment-300 font-semibold animate-pulse-soft"
    >
      Loading Chaldean World...
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProgressProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Training Mode Default: Full-Screen Elder Recording Kiosk at chaldean.world */}
                <Route path="/" element={<Kiosk />} />
                <Route path="/kiosk" element={<Kiosk />} />

                {/* Full Chaldean World Learner App */}
                <Route element={<Layout />}>
                  <Route path="learn" element={<Home />} />
                  <Route path="lessons" element={<Lessons />} />
                  <Route path="lessons/:lessonId" element={<LessonRunner />} />
                  <Route path="dictionary" element={<Dictionary />} />
                  <Route path="translator" element={<Translator />} />
                  <Route path="practice" element={<Practice />} />
                  <Route path="review" element={<Review />} />
                  <Route path="script" element={<ScriptAcademy />} />
                  <Route path="studio" element={<Studio />} />
                  <Route path="account" element={<Account />} />
                  <Route path="settings" element={<Navigate to="/account" replace />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </ProgressProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
