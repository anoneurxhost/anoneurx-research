import React, { Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import SiteRouter from './lib/SiteRouter';
import { signInUrl } from './lib/authHandoff';
import PageLoader from './components/PageLoader';
import CookieConsent from './components/cookies/CookieConsent';
import { AuthProvider } from './contexts/AuthContext';
import { NavigationProvider } from './contexts/NavigationContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { UserProvider } from './contexts/UserContext';
import PublicLayout from './layouts/PublicLayout';

const Research = React.lazy(() => import('./pages/research/Research'));
const AstraResearchPage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.ResearchPage })));
const NotFound = React.lazy(() => import('./pages/other/NotFound'));

/** /auth, /login and /signup -> auth.anoneurx.com, and back to this site afterwards */
const ToAuth = ({ mode }: { mode?: string }) => {
  const { search } = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(search);
    window.location.replace(signInUrl(mode ?? params.get('mode'), params.get('redirect')));
  }, [mode, search]);
  return <PageLoader />;
};

/** Routes use app paths, which src/lib/site.ts maps to this site's addresses. */
function App() {
  return (
    <SiteRouter>
      <AuthProvider>
        <NavigationProvider>
          <UserProvider>
            <NotificationProvider>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<PublicLayout />}>
                    <Route path="research" element={<Research />} />
                    <Route path="read/:id" element={<Navigate to="/research" replace />} />
                    <Route path="read-paper/:id" element={<Navigate to="/research" replace />} />
                    <Route path="research/read/:id" element={<Navigate to="/research" replace />} />
                    <Route path="research/read-paper/:id" element={<Navigate to="/research" replace />} />
                    <Route path="share/paper/:id" element={<Navigate to="/research" replace />} />
                    <Route path="share/read/:id" element={<Navigate to="/research" replace />} />
                    <Route path="share/:id" element={<Navigate to="/research" replace />} />
                    <Route path="view-in-journal" element={<Navigate to="/research" replace />} />
                    <Route path="strategic-kpis" element={<Navigate to="/research" replace />} />
                    <Route path="research" element={<AstraResearchPage />} />
                    <Route path="auth" element={<ToAuth />} />
                    <Route path="login" element={<ToAuth mode="login" />} />
                    <Route path="signup" element={<ToAuth mode="signup" />} />
                  </Route>
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
              <CookieConsent />
            </NotificationProvider>
          </UserProvider>
        </NavigationProvider>
      </AuthProvider>
    </SiteRouter>
  );
}

export default App;
