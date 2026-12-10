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
    <header className="relative z-50 shrink-0 bg-black text-white">
      <div className="flex items-center justify-between px-4 py-5 sm:px-6">
        <Link href="/" className="brand-mark text-xl font-bold sm:text-2xl" onClick={handleNavigation}>
          Aux points
        </Link>

        {/* Nav desktop */}
        <nav className="hidden lg:flex items-center gap-5 text-sm xl:gap-6 xl:text-base">
          {links.map((link) => (
            <Link key={link.text} href={link.href} className="hover:underline" onClick={handleNavigation}>
              {link.text}
            </Link>
          ))}
        </nav>

        {/* Hamburger mobile */}
        <button
          className="flex flex-col gap-1 p-1 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <span className="w-6 h-0.5 bg-white block"></span>
          <span className="w-6 h-0.5 bg-white block"></span>
          <span className="w-6 h-0.5 bg-white block"></span>
        </button>
      </div>

      {/* Drawer mobile */}
      <div
        className={`fixed inset-y-0 right-0 z-50 flex w-[min(22rem,88vw)] flex-col gap-5 border-l border-white/20 bg-black px-7 py-8 text-lg transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {links.map((link) => (
          <Link
            key={link.text}
            href={link.href}
            className="hover:underline"
            onClick={handleNavigation}
          >
            {link.text}
          </Link>
        ))}
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </header>
  );
}

