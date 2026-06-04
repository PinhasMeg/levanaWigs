import Link from "next/link";
import LegalDocument from "../components/legal-document";
import { legalInfo } from "../data/legal";

export const metadata = {
  title: "Politique cookies | Levana Wigs",
  description: "Politique de gestion des cookies Levana Wigs."
};

export default function PolitiqueCookiesPage() {
  return (
    <LegalDocument
      title="Politique cookies"
      intro={`Cette page detaille l'usage des cookies sur ${legalInfo.domain}. Derniere mise a jour : ${legalInfo.lastUpdate}.`}
    >
      <section>
        <h2>1. Qu&apos;est-ce qu&apos;un cookie ?</h2>
        <p>
          Un cookie est un petit fichier depose sur votre terminal lors de la consultation du site. Il
          permet de memoriser des informations techniques ou vos preferences.
        </p>
      </section>
      <section>
        <h2>2. Cookies utilises</h2>
        <h3>Cookies strictement necessaires</h3>
        <p>
          Indispensables au fonctionnement (securite, session, memorisation de votre choix cookies). Ils
          ne necessitent pas de consentement.
        </p>
        <h3>Cookies de mesure d&apos;audience</h3>
        <p>
          Permettent de comprendre l&apos;usage du site (pages vues, parcours). Ils ne sont deposees qu&apos;avec
          votre accord via le bandeau cookies.
        </p>
        <h3>Stockage local</h3>
        <p>
          Nous enregistrons votre choix cookies dans le stockage local du navigateur (cle :{" "}
          <code>levana-cookies-consent</code>).
        </p>
      </section>
      <section>
        <h2>3. Gerer vos preferences</h2>
        <p>
          Lors de votre premiere visite, un bandeau vous permet d&apos;accepter ou de refuser les cookies non
          essentiels. Vous pouvez modifier votre choix en supprimant les donnees du site dans les
          parametres de votre navigateur, puis en rechargeant la page.
        </p>
        <p>
          Vous pouvez aussi configurer votre navigateur pour bloquer les cookies : Chrome, Safari, Firefox
          et Edge proposent ces options dans leurs reglages de confidentialite.
        </p>
      </section>
      <section>
        <h2>4. Duree de conservation</h2>
        <ul>
          <li>Choix cookies : 13 mois</li>
          <li>Cookies de session : supprimes a la fermeture du navigateur</li>
          <li>Cookies d&apos;audience : 13 mois maximum si acceptes</li>
        </ul>
      </section>
      <section>
        <h2>5. Contact</h2>
        <p>
          Questions sur les cookies : {legalInfo.email}. Consultez aussi notre{" "}
          <Link href="/politique-de-confidentialite">politique de confidentialite</Link>.
        </p>
      </section>
    </LegalDocument>
  );
}
