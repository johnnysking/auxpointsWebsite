export default function Footer({ className }) {
  return (
    <footer
      className={`p-6 text-center text-sm text-white bg-black ${className}`}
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

