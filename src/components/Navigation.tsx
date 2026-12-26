"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { heroData, siteConfig } from "@/data/portfolio";
import { useLenis } from "lenis/react";

export default function Navigation() {
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["about", "the-vahan", "aavora-global", "work", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href) as HTMLElement | null;
    if (target) {
      if (lenis) {
        lenis.scrollTo(target, { offset: -24 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[90] transition-all duration-500 ${
          scrolled
            ? "bg-charcoal/85 backdrop-blur-md border-b border-ivory/10 py-3.5"
            : "bg-transparent py-5 md:py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] 2xl:max-w-[1600px] items-center justify-between px-4 sm:px-6 md:px-10 lg:px-14">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="group flex items-center gap-3 text-ivory focus-visible:outline-sage"
            aria-label="Scroll to top"
          >
            <span className="font-display text-lg font-bold tracking-[-0.04em]">
              {siteConfig.shortName}
            </span>
            <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-sage transition-transform duration-300 group-hover:scale-150" />
            <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-muted group-hover:text-ivory transition-colors">
              Product · Ventures
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 lg:gap-10"
          >
            {heroData.navItems.map((item) => {
              const isActive =
                activeId === item.href ||
                (item.href === "#the-vahan" && activeId === "#work");
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isActive ? "text-ivory" : "text-ivory-muted hover:text-ivory"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-sage transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              );
            })}

            <Link
              href={siteConfig.resumePath}
              className="inline-flex items-center gap-1.5 border border-ivory/20 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory hover:border-sage hover:text-sage transition-colors duration-300"
            >
              Resume
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex md:hidden items-center gap-2 border border-ivory/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory"
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            {menuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[85] flex flex-col justify-between bg-charcoal px-6 pt-28 pb-10 md:hidden"
          >
            <nav className="flex flex-col gap-5">
              {heroData.navItems.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.4 }}
                  className="flex items-baseline justify-between border-b border-ivory/10 pb-4 font-display text-4xl font-semibold uppercase tracking-[-0.03em] text-ivory hover:text-sage transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-ivory-muted">0{idx + 1}</span>
                </motion.a>
              ))}
              <Link
                href={siteConfig.resumePath}
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex w-fit items-center gap-2 border border-sage/60 px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-sage"
              >
                Download Resume
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>

            <div className="flex flex-col gap-3 border-t border-ivory/10 pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory-muted">
              <a href={`mailto:${siteConfig.email}`} className="text-ivory">
                {siteConfig.email}
              </a>
              <div className="flex items-center gap-6 pt-1">
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sage"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sage"
                >
                  GitHub <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
