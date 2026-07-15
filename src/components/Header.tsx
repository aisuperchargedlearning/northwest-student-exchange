import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { site } from "../content/content";

/**
 * Fixed header. Transparent over the dark page heroes; gains a light
 * background (and swaps to the primary logo) once the page scrolls.
 */
export default function Header(): JSX.Element {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-cinematic ${
        solid ? "bg-bone/95 shadow-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-wide items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3">
          <img
            src={solid ? site.logos.primary : site.logos.alternate}
            alt={`${site.name} logo`}
            className="h-10 w-auto sm:h-12"
          />
          <span className="sr-only">{site.name}</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {site.nav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `text-sm font-medium uppercase tracking-widest transition-colors duration-300 ${
                  solid
                    ? isActive
                      ? "text-clay"
                      : "text-ink hover:text-clay"
                    : isActive
                      ? "text-bone"
                      : "text-bone/80 hover:text-bone"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className={`flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden ${
            solid ? "text-ink" : "text-bone"
          }`}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span
            className={`h-0.5 w-6 bg-current transition-transform duration-300 ${
              menuOpen ? "translate-y-1 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-current transition-transform duration-300 ${
              menuOpen ? "-translate-y-1 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile navigation panel */}
      {menuOpen && (
        <nav className="border-t border-ink/10 bg-bone px-5 pb-6 pt-2 md:hidden" aria-label="Mobile">
          {site.nav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block py-3 text-base font-medium uppercase tracking-widest ${
                  isActive ? "text-clay" : "text-ink"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
