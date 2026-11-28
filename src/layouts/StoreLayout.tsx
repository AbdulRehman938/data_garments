import { Outlet } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import ScrollToTop from '../components/common/ScrollToTop';

export default function StoreLayout() {
  return <div className="flex flex-col min-h-screen"><ScrollToTop /><Header /><main className="grow"><Outlet /></main><Footer /></div>;
}
