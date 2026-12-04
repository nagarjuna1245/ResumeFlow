import { lazy, Suspense } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './contexts/AuthContext';
import HomePage from './pages/HomePage';

// Lazy-load secondary routes so homepage bundle stays lean and lag-free
const TemplatesPage = lazy(() => import('./pages/TemplatesPage'));
const TemplateDetailPage = lazy(() => import('./pages/TemplateDetailPage'));
const ResumeBuilderPage = lazy(() => import('./pages/ResumeBuilderPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));

const GOOGLE_CLIENT_ID = "304094946100-ornbfkcso6ovan8ukimgl6h7v54enmnk.apps.googleusercontent.com";

function PageLoader() {
  return (
    <div className="min-h-[100dvh] bg-bg flex items-center justify-center px-4">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <div className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        </div>
        <span className="text-xs font-mono uppercase tracking-widest text-ink-muted">
          Loading ResumeFlow
        </span>
      </div>
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
        <AuthProvider>
          <MotionConfig reducedMotion="user">
            <BrowserRouter>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/templates" element={<TemplatesPage />} />
                  <Route path="/templates/:id" element={<TemplateDetailPage />} />
                  <Route path="/builder" element={<ResumeBuilderPage />} />
                  <Route path="/editor/new" element={<ResumeBuilderPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </MotionConfig>
        </AuthProvider>
      </GoogleOAuthProvider>
    </HelmetProvider>
  );
}

export default App;
