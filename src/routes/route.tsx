/* eslint-disable react-refresh/only-export-components */
import { createBrowserRouter } from 'react-router-dom';
import { lazy, Suspense, type ReactNode } from 'react';
import StoreLayout from '../layouts/StoreLayout';
import AuthLayout from '../layouts/AuthLayout';
import { Skeleton } from '../components/common/Skeleton';

const HomePage = lazy(() => import('../pages').then((module) => ({ default: module.HomePage })));
const Login = lazy(() => import('../pages/auth/Login'));
const Signup = lazy(() => import('../pages/auth/Signup'));
const VerifyOtp = lazy(() => import('../pages/auth/VerifyOtp'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));
const UpdatePassword = lazy(() => import('../pages/auth/UpdatePassword'));
const ProfileSettings = lazy(() => import('../pages/storefront/ProfileSettings'));
const NotFound = lazy(() => import('../pages/storefront/NotFound'));
const Shop = lazy(() => import('../pages/storefront/Shop'));
const ProductDetail = lazy(() => import('../pages/storefront/ProductDetail'));
const Checkout = lazy(() => import('../pages/storefront/Checkout'));
const About = lazy(() => import('../pages/storefront/About'));
const Contact = lazy(() => import('../pages/storefront/Contact'));
const Privacy = lazy(() => import('../pages/storefront/Privacy'));
const Terms = lazy(() => import('../pages/storefront/Terms'));
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const AdminCategories = lazy(() => import('../pages/admin/AdminCategories'));
const AdminProducts = lazy(() => import('../pages/admin/AdminProducts'));
const AdminAddProduct = lazy(() => import('../pages/admin/AdminAddProduct'));
const AdminUsers = lazy(() => import('../pages/admin/AdminUsers'));
const AdminSales = lazy(() => import('../pages/admin/AdminSales'));
const AdminBulkUpload = lazy(() => import('../pages/admin/AdminBulkUpload'));
const AdminServices = lazy(() => import('../pages/admin/AdminServices'));
const AdminOrders = lazy(() => import('../pages/admin/AdminOrders'));
const AdminBestSellers = lazy(() => import('../pages/admin/AdminBestSellers'));
const AdminReviews = lazy(() => import('../pages/admin/AdminReviews'));

const PageFallback = () => <Skeleton className="min-h-screen w-full" />;
const page = (element: ReactNode) => <Suspense fallback={<PageFallback />}>{element}</Suspense>;

export const router = createBrowserRouter([
  /* ── Public routes with Header + Footer ── */
  {
    path: '/',
    element: <StoreLayout />,
    children: [
      { index: true, element: page(<HomePage />) },
      { path: 'shop', element: page(<Shop />) },
      { path: 'product/:id', element: page(<ProductDetail />) },
      { path: 'checkout', element: page(<Checkout />) },
      { path: 'about', element: page(<About />) },
      { path: 'contact', element: page(<Contact />) },
      { path: 'privacy', element: page(<Privacy />) },
      { path: 'terms', element: page(<Terms />) },
      { path: 'lookbook', element: page(<Shop />) },
    ],
  },

  /* ── Auth routes (Header only, centered content) ── */
  {
    path: '/login',
    element: <AuthLayout>{page(<Login />)}</AuthLayout>,
  },
  {
    path: '/signup',
    element: <AuthLayout>{page(<Signup />)}</AuthLayout>,
  },
  {
    path: '/verify-otp',
    element: <AuthLayout>{page(<VerifyOtp />)}</AuthLayout>,
  },
  {
    path: '/forgot-password',
    element: <AuthLayout>{page(<ForgotPassword />)}</AuthLayout>,
  },
  {
    path: '/update-password',
    element: <AuthLayout>{page(<UpdatePassword />)}</AuthLayout>,
  },
  {
    path: '/profile-settings',
    element: <AuthLayout>{page(<ProfileSettings />)}</AuthLayout>,
  },
  {
    path: '/wishlist',
    element: <AuthLayout>{page(<ProfileSettings />)}</AuthLayout>,
  },
  {
    path: '/order-history',
    element: <AuthLayout>{page(<ProfileSettings />)}</AuthLayout>,
  },

  /* ── Admin routes ── */
  {
    path: '/admin',
    element: page(<AdminDashboard />),
    children: [
      { index: true, element: page(<AdminDashboard />) },
      { path: 'dashboard', element: page(<AdminDashboard />) },
      { path: 'categories', element: page(<AdminCategories />) },
      { path: 'products', element: page(<AdminProducts />) },
      { path: 'products/add', element: page(<AdminAddProduct />) },
      { path: 'bulk-upload', element: page(<AdminBulkUpload />) },
      { path: 'services', element: page(<AdminServices />) },
      { path: 'orders', element: page(<AdminOrders />) },
      { path: 'reviews', element: page(<AdminReviews />) },
      { path: 'best-sellers', element: page(<AdminBestSellers />) },
      { path: 'users', element: page(<AdminUsers />) },
      { path: 'sales', element: page(<AdminSales />) },
      { path: 'profile-settings', element: page(<ProfileSettings />) },
    ],
  },

  { path: '*', element: page(<NotFound />) },
]);
