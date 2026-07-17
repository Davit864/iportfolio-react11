import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import ScrollTop from './ScrollTop.jsx';
import Preloader from './Preloader.jsx';

export default function Layout() {
  return (
    <>
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
      <ScrollTop />
      <Preloader />
    </>
  );
}
