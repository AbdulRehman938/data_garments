/* eslint-disable react-refresh/only-export-components */
import { createBrowserRouter } from 'react-router-dom';
import { 
  HomePage, 
  Login, 
  Signup, 
  VerifyOtp, 
  ForgotPassword, 
  UpdatePassword,
  ProfileSettings, 
  NotFound, 
  Shop, 
  ProductDetail 
} from '../pages';
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminCategories from '../pages/admin/AdminCategories';
import AdminProducts from '../pages/admin/AdminProducts';
import AdminAddProduct from '../pages/admin/AdminAddProduct';
import AdminUsers from '../pages/admin/AdminUsers';
import AdminSales from '../pages/admin/AdminSales';
import AdminBulkUpload from '../pages/admin/AdminBulkUpload';
import AdminServices from '../pages/admin/AdminServices';
import AdminOrders from '../pages/admin/AdminOrders';
import AdminBestSellers from '../pages/admin/AdminBestSellers';
import AdminReviews from '../pages/admin/AdminReviews';
import Checkout from '../pages/storefront/Checkout';
import About from '../pages/storefront/About';
import Contact from '../pages/storefront/Contact';
import Privacy from '../pages/storefront/Privacy';
import Terms from '../pages/storefront/Terms';
import StoreLayout from '../layouts/StoreLayout';
import AuthLayout from '../layouts/AuthLayout';

export const router = createBrowserRouter([
  /* ── Public routes with Header + Footer ── */
  {
    path: '/',
    element: <StoreLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'shop', element: <Shop /> },
      { path: 'product/:id', element: <ProductDetail /> },
      { path: 'checkout', element: <Checkout /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'privacy', element: <Privacy /> },
      { path: 'terms', element: <Terms /> },
      { path: 'lookbook', element: <Shop /> },
    ],
  },

  /* ── Auth routes (Header only, centered content) ── */
  {
    path: '/login',
    element: <AuthLayout><Login /></AuthLayout>,
  },
  {
    path: '/signup',
    element: <AuthLayout><Signup /></AuthLayout>,
  },
  {
    path: '/verify-otp',
    element: <AuthLayout><VerifyOtp /></AuthLayout>,
  },
  {
    path: '/forgot-password',
    element: <AuthLayout><ForgotPassword /></AuthLayout>,
  },
  {
    path: '/update-password',
    element: <AuthLayout><UpdatePassword /></AuthLayout>,
  },
  {
    path: '/profile-settings',
    element: <AuthLayout><ProfileSettings /></AuthLayout>,
  },
  {
    path: '/wishlist',
    element: <AuthLayout><ProfileSettings /></AuthLayout>,
  },
  {
    path: '/order-history',
    element: <AuthLayout><ProfileSettings /></AuthLayout>,
  },

  /* ── Admin routes ── */
  {
    path: '/admin',
    element: <AdminDashboard />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'dashboard', element: <AdminDashboard /> },
      { path: 'categories', element: <AdminCategories /> },
      { path: 'products', element: <AdminProducts /> },
      { path: 'products/add', element: <AdminAddProduct /> },
      { path: 'bulk-upload', element: <AdminBulkUpload /> },
      { path: 'services', element: <AdminServices /> },
      { path: 'orders', element: <AdminOrders /> },
      { path: 'reviews', element: <AdminReviews /> },
      { path: 'best-sellers', element: <AdminBestSellers /> },
      { path: 'users', element: <AdminUsers /> },
      { path: 'sales', element: <AdminSales /> },
      { path: 'profile-settings', element: <ProfileSettings /> },
    ],
  },

  { path: '*', element: <NotFound /> },
]);
