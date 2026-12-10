"use client";
import { useState } from "react";
import Link from 'next/link';
import { useAnimation } from "./components/AnimationContext";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { setHasPlayed } = useAnimation();

  const handleNavigation = (href) => {
    setHasPlayed(href !== "/");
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
    <header className="relative z-50 bg-black text-white">
      <div className="flex justify-between items-center p-6">
        <Link href="/" className="brand-mark text-2xl font-bold" onClick={() => handleNavigation("/")}>
          Aux points
        </Link>

        {/* Nav desktop */}
        <nav className="hidden md:flex space-x-6">
          {links.map((link) => (
            <Link key={link.text} href={link.href} className="hover:underline" onClick={() => handleNavigation(link.href)}>
              {link.text}
            </Link>
          ))}
        </nav>

        {/* Hamburger mobile */}
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className="w-6 h-0.5 bg-white block"></span>
          <span className="w-6 h-0.5 bg-white block"></span>
          <span className="w-6 h-0.5 bg-white block"></span>
        </button>
      </div>

      {/* Drawer mobile */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-64 bg-black p-6 flex flex-col space-y-4 transform transition-transform duration-300 z-50 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {links.map((link) => (
          <Link
            key={link.text}
            href={link.href}
            className="hover:underline"
            onClick={() => handleNavigation(link.href)}
          >
            {link.text}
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

