"use client";
import { useState } from "react";
import Link from 'next/link';
import { useAnimation } from "./components/AnimationContext";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { setHasPlayed } = useAnimation();

  const handleNavigation = () => {
    setHasPlayed(true);
    setOpen(false);
  };

  const links = [
    { href: "/", text: "Accueil" },
    { href: "/galerie", text: "la p'tite galerie" },
    { href: "/projets", text: "appel de projets" },
    { href: "/artistes", text: "programmation à venir" },
    // { href: "/serre", text: "la serre" },
    // { href: "/balcon", text: "le balcon" },
    { href: "/contact", text: "contact" },
  ];

  return (
    <header className="site-chrome site-chrome--header relative z-50 bg-black text-white">
      <div className="site-chrome__bar">
        <Link href="/" className="site-chrome__brand brand-mark" onClick={handleNavigation}>
          aux points
        </Link>

        {/* Nav desktop */}
        <nav className="site-chrome__nav hidden md:flex" aria-label="Navigation principale">
          {links.map((link) => (
            <Link key={link.text} href={link.href} onClick={handleNavigation}>
              <span aria-hidden="true">—</span>{link.text}
            </Link>
          ))}
        </nav>

        {/* Hamburger mobile */}
        <button
          className="site-chrome__menu md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          <span>menu</span>
          <i aria-hidden="true" />
        </button>
      </div>

      {/* Drawer mobile */}
      <div
        className={`site-chrome__drawer md:hidden fixed top-0 right-0 h-full w-72 bg-black flex flex-col transform transition-transform duration-300 z-50 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button className="site-chrome__drawer-close" onClick={() => setOpen(false)} aria-label="Fermer le menu">fermer <span aria-hidden="true">×</span></button>
        {links.map((link) => (
          <Link
            key={link.text}
            href={link.href}
            onClick={handleNavigation}
          >
            <span aria-hidden="true">—</span>{link.text}
          </Link>
        ))}
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </header>
  );
}

