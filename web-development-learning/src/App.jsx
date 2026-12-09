import { useLayoutEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Errors from "./pages/Errors.jsx";
import FixGuides from "./pages/FixGuides.jsx";
import Contact from "./pages/Contact.jsx";
import Learn from "./pages/Learn.jsx";
import Templates from "./pages/Templates.jsx";
import CodeHelper from "./pages/CodeHelper.jsx";
import AIHelper from "./pages/AIHelper.jsx";
import CodePlayground from "./pages/CodePlayground.jsx";
import WebTimePortal from "./pages/WebTimePortal.jsx";

const motionTargets = [
  ".page-hero > .container",
  ".section-heading",
  ".topic-card",
  ".content-card",
  ".template-card",
  ".learning-roadmap article",
  ".learning-roadmap-heading",
  ".guide-option",
  ".contact-info",
  ".helper-result-card",
  ".guide-detail",
  ".learning-detail",
  ".contact-form",
  ".helper-form",
  ".playground-workspace",
  ".playground-tips",
  ".template-learning-note",
  ".cta-panel",
  ".quote-panel",
  ".notice-box",
  ".tip-box",
  ".checklist-card",
  ".code-window",
  ".empty-state",
  ".objective",
  ".learning-tab",
].join(", ");

export default function App() {
  const location = useLocation();

  useLayoutEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return undefined;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("motion-revealed");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

    document.querySelectorAll(motionTargets).forEach(element => {
      element.classList.add("motion-reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/errors" element={<Errors />} />
          <Route path="/fix-guides" element={<FixGuides />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/code-helper" element={<CodeHelper />} />
          <Route path="/ai-helper" element={<AIHelper />} />
          <Route path="/playground" element={<CodePlayground />} />
          <Route path="/time-portal" element={<WebTimePortal />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
