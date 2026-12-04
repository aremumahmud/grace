import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import BackToTop from '../components/layout/BackToTop.jsx';
import useScrollReveal from '../hooks/useScrollReveal.js';

export default function RootLayout({ children }) {
  useScrollReveal();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
