import { Hero, CategoryCards, BestSellers } from '../components';
import { useLenis } from '../hooks/useLenis';

export const HomePage = () => {
  useLenis();

  return (
    <div className="font-sans">
      <Hero />
      <CategoryCards />
      <BestSellers />
    </div>
  );
};

export { default as Login } from './auth/Login';
export { default as Signup } from './auth/Signup';
export { default as VerifyOtp } from './auth/VerifyOtp';
export { default as ForgotPassword } from './auth/ForgotPassword';
export { default as UpdatePassword } from './auth/UpdatePassword';
export { default as ProfileSettings } from './storefront/ProfileSettings';
export { default as NotFound } from './storefront/NotFound';
export { default as ServerError } from './storefront/ServerError';
export { default as Shop } from './storefront/Shop';
export { default as ProductDetail } from './storefront/ProductDetail';