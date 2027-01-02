import { lazy } from 'react';
// import { useDispatch } from 'react-redux';
import { Route, Routes } from 'react-router-dom';
import Layout from './Layout';
// import { refresh } from 'redux/auth/authOperations';
import { PrivateRoute } from './PrivateRoute';
import { RestrictedRoute } from './RestrictedRoute';
import { GlobalStyle } from './GlobalStyle';
import { Toaster } from 'react-hot-toast';
import { LanguageProvider } from 'i18n';

const HomePage = lazy(() => import('../pages/Home'));
const RegisterPage = lazy(() => import('../pages/Register'));
const LoginPage = lazy(() => import('../pages/Login'));
const ContactsPage = lazy(() => import('../pages/Contacts'));
const TasksPage = lazy(() => import('../pages/Tasks'));
const ContactEditPage = lazy(() => import('../pages/ContactEdit'));
const ProfilePage = lazy(() => import('../pages/Profile'));
const CalcPage = lazy(() => import('../pages/Calculator'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

export const App = () => {
  return (
    <LanguageProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route
            path="/register"
            element={
              <RestrictedRoute redirectTo="/" component={<RegisterPage />} />
            }
          />
          <Route
            path="/login"
            element={
              <RestrictedRoute redirectTo="/" component={<LoginPage />} />
            }
          />
          <Route
            path="/contacts"
            element={
              <PrivateRoute redirectTo="/" component={<ContactsPage />} />
            }
          />
          <Route
            path="/contacts/:contactId"
            element={
              <PrivateRoute
                redirectTo="/contacts"
                component={<ContactEditPage />}
              />
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute redirectTo="/" component={<ProfilePage />} />
            }
          />
          <Route
            path="/tasks"
            element={<PrivateRoute redirectTo="/" component={<TasksPage />} />}
          />
          <Route
            path="/calc"
            element={<CalcPage />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>

      <Toaster
        position="bottom-right"
        gutter={8}
        toastOptions={{
          duration: 2600,
          style: {
            boxSizing: 'border-box',
            maxWidth: 'min(320px, calc(100vw - 32px))',
            padding: '8px 12px',
            border: '1px solid var(--app-border)',
            borderRadius: '12px',
            background: 'rgba(226, 232, 240, 0.96)',
            color: 'var(--app-text)',
            fontSize: '13px',
            fontWeight: 600,
            lineHeight: 1.35,
            overflowWrap: 'anywhere',
            boxShadow: '0 8px 22px rgba(15, 23, 42, 0.18)',
          },
          success: {
            duration: 2200,
            iconTheme: { primary: '#15803d', secondary: '#f0fdf4' },
          },
          error: {
            duration: 4200,
            style: { borderColor: 'rgba(185, 28, 28, 0.5)' },
            iconTheme: { primary: '#b91c1c', secondary: '#fef2f2' },
          },
          loading: {
            iconTheme: { primary: '#475569', secondary: '#e2e8f0' },
          },
        }}
      />
      <GlobalStyle />
    </LanguageProvider>
  );
};
