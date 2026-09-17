"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Check initial system preference or class
    if (typeof window !== "undefined") {
      const checkTheme = () => {
        if (document.documentElement.classList.contains('light')) {
          setIsDark(false);
        } else if (document.documentElement.classList.contains('dark')) {
          setIsDark(true);
        } else {
          setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
        }
      };
      
      // Run once on mount
      checkTheme();
      
      // Optional: Listen for OS theme changes
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => {
        if (!document.documentElement.classList.contains('light') && !document.documentElement.classList.contains('dark')) {
          setIsDark(mediaQuery.matches);
        }
      };
      
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      setIsDark(false);
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "py-4 bg-background/80 backdrop-blur-md border-b border-foreground/5" : "py-6 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="#home" className="text-xl font-bold tracking-tighter hover:text-brand-neon transition-colors duration-300">
          S.S
        </Link>

        <div className="flex items-center space-x-6">
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setActiveSection(link.name)}
                className="relative text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                {link.name}
                {activeSection === link.name && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute -bottom-2 left-0 w-full h-[2px] bg-brand-neon rounded-full"
                  />
                )}
              </Link>
            ))}
          </div>

          <button 
            onClick={toggleTheme} 
            className="text-foreground/80 hover:text-brand-neon transition-colors p-2 rounded-full hover:bg-foreground/5"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Mobile Nav Toggle */}
          <button
            className="md:hidden text-foreground p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-foreground/5 py-4 px-6 md:hidden flex flex-col space-y-4"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => {
                setActiveSection(link.name);
                setMobileMenuOpen(false);
              }}
              className={`text-lg font-medium ${
                activeSection === link.name ? "text-brand-neon" : "text-foreground/80"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}

