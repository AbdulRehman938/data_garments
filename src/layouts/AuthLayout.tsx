import type { ReactNode } from 'react';
import Header from '../components/common/Header';
import ScrollToTop from '../components/common/ScrollToTop';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen flex flex-col bg-bg-silk-glow"><ScrollToTop /><Header /><div className="w-full grow flex items-start justify-center px-0 py-8 md:py-5 lg:py-10">{children}</div></div>;
}
