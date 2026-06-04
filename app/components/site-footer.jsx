import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Link className="logo logo--footer" href="/" aria-label="Accueil Levana Wigs">
            <span className="logo-title">Levana Wigs</span>
            <span className="logo-tagline">Hair repair</span>
          </Link>
          <p>&copy; 2026 LevanaWigs. Perruques premium, reparation et formations.</p>
        </div>
        <nav className="site-footer-legal" aria-label="Informations legales">
          <Link href="/mentions-legales">Mentions legales</Link>
          <Link href="/politique-de-confidentialite">Confidentialite</Link>
          <Link href="/politique-cookies">Cookies</Link>
          <Link href="/conditions-generales-de-vente">CGV</Link>
        </nav>
      </div>
    </footer>
  );
}
