import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "../data/resume";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(navLinks[0]?.href ?? "");
  const menuId = useId();
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => setIsOpen(false);

  // Close the mobile menu on Escape and return focus to the toggle button.
  useEffect(() => {
    if (!isOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Move focus into the panel when it opens so keyboard users land on it.
  useEffect(() => {
    if (isOpen) {
      menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    }
  }, [isOpen]);

  // Highlight the nav link for whichever section is currently in view.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (mostVisible) {
          setActiveHref(`#${mostVisible.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-lg backdrop-saturate-150 transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950/80">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="rounded-sm text-lg font-semibold tracking-tight text-slate-900 transition-colors dark:text-white"
        >
          {profile.name}
        </a>

        <div className="flex items-center gap-2 md:gap-4">
          {/* Desktop navigation */}
          <ul role="list" className="hidden gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-400">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`nav-link rounded-sm px-1 py-0.5 transition-colors duration-200 hover:text-slate-900 dark:hover:text-white ${
                      isActive ? "font-semibold text-blue-700 dark:text-blue-400" : ""
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <ThemeToggle />

          {/* Mobile menu toggle */}
          <button
            ref={toggleButtonRef}
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 md:hidden"
            aria-expanded={isOpen}
            aria-controls={menuId}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation panel */}
      <div
        id={menuId}
        ref={menuRef}
        hidden={!isOpen}
        className="border-t border-slate-200/80 bg-white/95 backdrop-blur-lg transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950/95 md:hidden"
      >
        <ul role="list" className="flex flex-col gap-1 px-4 py-3">
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={closeMenu}
                  className={`block rounded-md px-3 py-2 text-base font-medium text-slate-700 transition-colors duration-200 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white ${
                    isActive ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300" : ""
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
