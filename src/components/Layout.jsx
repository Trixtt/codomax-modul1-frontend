import Navbar from './Navbar';
import Footer from './Footer';
import BackToTop from './BackToTop';
import ScrollProgress from './ScrollProgress';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
