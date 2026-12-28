import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowDownToLine, ArrowRight, Menu, Moon, Sun, X } from "./Icons";
import { profile } from "../data/portfolio";
import { useTheme } from "./ThemeContext";

const nav = [
  ["/", "home", "Home"],
  ["/about", "about", "About"],
  ["/experience", "experience", "Experience"],
  ["/projects", "projects", "Projects"],
  ["/contact", "contact", "Contact"],
];

export default function Layout() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showTop, setShowTop] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      window.scrollTo(0, 0);
      return;
    }

    const sectionIds = nav.map(([, id]) => id);
    const updateActive = () => {
      const elements = sectionIds
        .map((id) => ({ id, el: document.getElementById(id) }))
        .filter((item) => item.el);

      if (!elements.length) return;

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection(elements[elements.length - 1].id);
        return;
      }

      const offset = 150;
      let current = elements[0].id;
      for (const { id, el } of elements) {
        if (el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActive();
      });
    };

    updateActive();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [pathname]);

  const handleNavClick = (e, path, sectionId) => {
    setOpen(false);
    if (pathname === "/") {
      const target = document.getElementById(sectionId);
      if (target) {
        e.preventDefault();
        setActiveSection(sectionId);
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    if (path !== "/" && pathname !== path) {
      e.preventDefault();
      navigate("/");
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link
            to="/"
            className="brand"
            onClick={(e) => handleNavClick(e, "/", "home")}
          >
            <span className="brand-mark">PB</span>
            <span className="brand-copy"><strong>{profile.name}</strong><small>{profile.role}</small></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map(([path, sectionId, label]) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                className={({ isActive: routeActive }) =>
                  (pathname === "/" ? activeSection === sectionId : routeActive) ? "active" : ""
                }
                onClick={(e) => handleNavClick(e, path, sectionId)}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className={`theme-toggle theme-pill ${theme === "dark" ? "is-dark" : ""}`}
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              <span className="theme-option"><Sun size={15} /></span>
              <span className="theme-option"><Moon size={15} /></span>
            </button>
            <a className="button button-primary header-cv" href={profile.cv} download><ArrowDownToLine size={17} /> Download CV</a>
            <button className="menu-toggle" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
          </div>
          <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
        </div>
      </header>
      <AnimatePresence>
        {open && <motion.div className="mobile-nav-panel" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
          {nav.map(([path, sectionId, label]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive: routeActive }) =>
                (pathname === "/" ? activeSection === sectionId : routeActive) ? "active" : ""
              }
              onClick={(e) => handleNavClick(e, path, sectionId)}
            >
              {label}
            </NavLink>
          ))}
          <a className="button button-primary" href={profile.cv} download><ArrowDownToLine size={17} /> Download CV</a>
        </motion.div>}
      </AnimatePresence>
      <main><Outlet /></main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </footer>
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            className="floating-top-btn"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.22 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ArrowRight size={18} className="floating-top-icon" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
