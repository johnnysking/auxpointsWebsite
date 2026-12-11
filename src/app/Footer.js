export default function Footer({ className }) {
  return (
    <footer className={`site-chrome site-chrome--footer bg-black text-white ${className}`}>
      <div className="site-chrome__footer-bar">
        <span className="site-chrome__footer-mark" aria-hidden="true">✳︎</span>
        <span className="site-chrome__copyright">© Aux points. Tous droits réservés.</span>
        <span className="site-chrome__credit">
          Développé par{" "}
        <a
          href="https://www.jsroy.dev/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Jean-Sébastien Roy
        </a>
        .
        </span>
      </div>
    </footer>
  );
}

