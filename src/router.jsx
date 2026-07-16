import React, { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Lazy load public pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Work = lazy(() => import('./pages/Work'));
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const TechStack = lazy(() => import('./pages/TechStack'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const FAQ = lazy(() => import('./pages/FAQ'));
const ProjectInquiry = lazy(() => import('./pages/ProjectInquiry'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Lazy load admin pages
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminLayout = lazy(() => import('./components/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const ContactEnquiries = lazy(() => import('./pages/admin/ContactEnquiries'));
const ProjectRequests = lazy(() => import('./pages/admin/ProjectRequests'));
const Analytics = lazy(() => import('./pages/admin/Analytics'));
const Settings = lazy(() => import('./pages/admin/Settings'));
const Profile = lazy(() => import('./pages/admin/Profile'));

// Lazy load admin route guard
const ProtectedRoute = lazy(() => import('./components/admin/ProtectedRoute'));

// Beautiful loading fallback component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-brand-bg">
    <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const loadable = (Component) => (
  <Suspense fallback={<PageLoader />}>
    <Component />
  </Suspense>
);

// Wrap admin pages with ProtectedRoute
const protectedLoadable = (Component) => (
  <Suspense fallback={<PageLoader />}>
    <ProtectedRoute>
      <Component />
    </ProtectedRoute>
  </Suspense>
);

export const router = createBrowserRouter([
  // ─── Public Routes ───
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/',
        element: loadable(Home),
      },
      {
        path: '/about',
        element: loadable(About),
      },
      {
        path: '/services',
        element: loadable(Services),
      },
      {
        path: '/work',
        element: loadable(Work),
      },
      {
        path: '/work/:id',
        element: loadable(CaseStudy),
      },
      {
        path: '/tech-stack',
        element: loadable(TechStack),
      },
      {
        path: '/testimonials',
        element: loadable(Testimonials),
      },
      {
        path: '/faq',
        element: loadable(FAQ),
      },
      {
        path: '/inquiry',
        element: loadable(ProjectInquiry),
      },
      {
        path: '/contact',
        element: loadable(Contact),
      },
      {
        path: '/privacy',
        element: loadable(PrivacyPolicy),
      },
      {
        path: '/terms',
        element: loadable(Terms),
      },
      {
        path: '*',
        element: loadable(NotFound),
      },
    ],
  },

  // ─── Admin Login (no layout wrapper) ───
  {
    path: '/admin/login',
    element: loadable(AdminLogin),
  },

  // ─── Admin Protected Routes ───
  {
    path: '/admin',
    element: protectedLoadable(AdminLayout),
    children: [
      {
        index: true,
        element: loadable(AdminDashboard),
      },
      {
        path: 'contacts',
        element: loadable(ContactEnquiries),
      },
      {
        path: 'projects',
        element: loadable(ProjectRequests),
      },
      {
        path: 'analytics',
        element: loadable(Analytics),
      },
      {
        path: 'settings',
        element: loadable(Settings),
      },
      {
        path: 'profile',
        element: loadable(Profile),
      },
    ],
  },
]);

