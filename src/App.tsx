import { MotionConfig } from "framer-motion";
import { Route, Routes } from "react-router-dom";
import { Footer } from "./components/layout/Footer";
import { Nav } from "./components/layout/Nav";
import ScrollManager from "./components/layout/ScrollManager";
import { PageLines } from "./components/ui/PageLines";
import { CaseStudy } from "./pages/CaseStudy";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PageLines />
      <ScrollManager />
      <a
        href="#main"
        className="sr-only z-[90] bg-brass px-4 py-3 text-xs font-semibold uppercase tracking-widest text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  );
}
