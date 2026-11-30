import { lazy, Suspense, useEffect, useRef } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Header from "./components/layout/header";
import Home from "./pages/Home/Home";
import Footer from "./components/layout/footer";
import SEO from "./components/seo/SEO";
import AnalyticsChoice from "./components/common/AnalyticsChoice";

const Residence = lazy(() => import("./pages/Residence/Residence"));
const Amenities = lazy(() => import("./pages/Amenities/Amenities"));
const Layouts = lazy(() => import("./pages/Layouts/Layouts"));
const Contact = lazy(() => import("./pages/Contact/Contact"));
const TermsInfo = lazy(() => import("./pages/TermsInfo/TermsInfo"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions/TermsAndConditions"));

function ScrollToTop() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (previousPath.current !== pathname) {
      window.scrollTo(0, 0);
      document.getElementById("main-content")?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="site-container not-found">
      <SEO title="Page not found | Aloha Residence" noindex />
      <h1>Page not found</h1>
      <p>Explore our residences or contact us to find what you need.</p>
      <Link to="/" className="site-button">Return home</Link>
    </div>
  );
}

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <ScrollToTop />
        <Suspense fallback={<div className="page-loading" role="status">Loading Aloha Residence…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/residence/" element={<Residence />} />
            <Route path="/amenities/" element={<Amenities />} />
            <Route path="/layouts/" element={<Layouts />} />
            <Route path="/contact/" element={<Contact />} />
            <Route path="/privacy-policy/" element={<TermsInfo />} />
            <Route path="/terms-and-conditions/" element={<TermsAndConditions />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <AnalyticsChoice />
    </>
  );
}
