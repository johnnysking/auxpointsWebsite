export default function Footer({ className }) {
  return (
    <footer
      className={`shrink-0 px-4 py-5 text-center text-xs leading-relaxed text-white sm:px-6 sm:text-sm ${className}`}
    >
      © Aux points. Tous droits réservés. Développé par{" "}
      <a
        href="https://www.jsroy.dev/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 hover:text-gray-300"
      >
        Jean-Sébastien Roy
      </a>
      .
    </footer>
  );
}

