import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun } from "lucide-react";
// FocusMark import removed since it is replaced by your logo
import { ButtonLink } from "../ui/Button";
import { NAV_LINKS, SITE } from "../../data/content";
import { useDarkMode } from "../../hooks/useDarkMode";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isDark, toggle } = useDarkMode();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const handleNavClick = (to: string) => (e: React.MouseEvent) => {
    if (to.startsWith("/#")) {
      const id = to.slice(2);
      if (location.pathname === "/") {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        e.preventDefault();
        navigate(`/#${id}`);
      }
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/80 dark:bg-primary-950/80 backdrop-blur-xl border-b border-primary-200/50 dark:border-primary-700/40 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="container-page flex items-center justify-between h-16 sm:h-20" aria-label="Primary">
        <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="Acuity Learning Hub home">
          {/* LOGO MAXIMIZED HERE: Sized to w-11 h-11 to balance perfectly with the title text */}
          <img 
            src="/logo.png" 
            alt="Acuity Learning Hub Logo" 
            className="w-25 h-25 object-contain" 
          />
          <span className="font-display font-semibold text-base sm:text-lg tracking-tight text-primary-950 dark:text-paper">
            {SITE.shortName}
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) =>
            link.to.startsWith("/#") ? (
              <a
                key={link.label}
                href={link.to}
                onClick={handleNavClick(link.to)}
                className="text-sm font-medium text-ink-soft/80 dark:text-paper/75 hover:text-primary-600 dark:hover:text-accent-300 transition-colors"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.to}
                className="text-sm font-medium text-ink-soft/80 dark:text-paper/75 hover:text-primary-600 dark:hover:text-accent-300 transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-primary-200 dark:border-primary-600/50 text-primary-600 dark:text-paper hover:bg-primary-50 dark:hover:bg-primary-800/50 transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <ButtonLink href="/#contact" onClick={handleNavClick("/#contact")} variant="primary" className="!py-2.5 !px-5 text-sm">
            Contact Us
          </ButtonLink>
        </div>

        <button
          className="lg:hidden w-10 h-10 flex items-center justify-center text-primary-700 dark:text-paper"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <X className="w-6 h-6" />
              </motion.span>
            ) : (
              <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <Menu className="w-6 h-6" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-paper dark:bg-primary-950 border-b border-primary-200/50 dark:border-primary-700/40"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link, i) =>
                link.to.startsWith("/#") ? (
                  <motion.a
                    key={link.label}
                    href={link.to}
                    onClick={handleNavClick(link.to)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="py-3 text-base font-medium text-ink-soft dark:text-paper/85 border-b border-primary-100 dark:border-primary-800 last:border-none"
                  >
                    {link.label}
                  </motion.a>
                ) : (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.to}
                      className="block py-3 text-base font-medium text-ink-soft dark:text-paper/85 border-b border-primary-100 dark:border-primary-800"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                )
              )}
              <button
                onClick={toggle}
                className="flex items-center gap-2 py-3 text-base font-medium text-ink-soft dark:text-paper/85"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                {isDark ? "Light mode" : "Dark mode"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}