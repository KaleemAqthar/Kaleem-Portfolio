import { useEffect } from "react";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import { getPage } from "./seo";
import { initScrollAnimation } from "./scrollAnimation";

import AppleDock from "./components/AppleDock";
import PortfolioBackground from "./components/ui/background-snippets";
import { ThemeToggle } from "./components/ThemeToggle";
import FloatingAIRobot from "./components/ai-assistant/FloatingAIRobot";

import Hero from "./sections/Hero";
import SkillsMarquee from "./sections/SkillsMarquee";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

import ContactForm from "./pages/ContactForm";
import BookCall from "./pages/BookCall";
import Explore from "./pages/Explore";

function Layout({ children, showDock = false }) {
  return (
    <div className="relative min-h-screen text-[var(--text-primary)] transition-colors duration-300">
      <PortfolioBackground />
      <div className="fixed top-5 right-5 z-50">
        <ThemeToggle />
      </div>
      {children}
      {showDock && <AppleDock />}
      <FloatingAIRobot />
    </div>
  );
}

function Portfolio() {
  useEffect(initScrollAnimation, []);

  return (
    <Layout showDock={true}>
      <main>
        <Hero />
        <SkillsMarquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </Layout>
  );
}

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = getPage(pathname);
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);

    const robots = document.querySelector('meta[name="robots"]') ?? document.createElement("meta");
    robots.name = "robots";
    robots.content = page.noindex ? "noindex, follow" : "index, follow";
    if (!robots.isConnected) document.head.append(robots);
  }, [pathname]);

  return (
    <Routes>
      <Route
        path="/"
        element={<Portfolio />}
      />

      <Route
        path="/explore"
        element={
          <Layout showDock={false}>
            <Explore />
          </Layout>
        }
      />

      <Route
        path="/contact-me"
        element={
          <Layout showDock={false}>
            <ContactForm />
          </Layout>
        }
      />

      <Route
        path="/book-call"
        element={
          <Layout showDock={false}>
            <BookCall />
          </Layout>
        }
      />
      <Route
        path="*"
        element={
          <Layout>
            <main className="mx-auto max-w-xl px-6 py-32 text-center">
              <h1 className="mb-4 text-3xl font-semibold">Page not found</h1>
              <Link className="underline" to="/">Back to the portfolio</Link>
            </main>
          </Layout>
        }
      />
    </Routes>
  );
}

export default App;
