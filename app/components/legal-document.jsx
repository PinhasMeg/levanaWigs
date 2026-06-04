import Link from "next/link";
import SiteFooter from "./site-footer";

export default function LegalDocument({ title, intro, children }) {
  return (
    <>
      <header className="legal-header">
        <div className="legal-header-inner">
          <Link className="logo" href="/" aria-label="Retour a l'accueil Levana Wigs">
            <span className="logo-title">Levana Wigs</span>
            <span className="logo-tagline">Hair repair</span>
          </Link>
          <Link className="legal-back" href="/">
            Retour au site
          </Link>
        </div>
      </header>
      <main className="legal-page">
        <article className="legal-article">
          <p className="eyebrow">Informations legales</p>
          <h1>{title}</h1>
          {intro ? <p className="legal-intro">{intro}</p> : null}
          <div className="legal-content">{children}</div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
