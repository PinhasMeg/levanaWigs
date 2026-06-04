import LegalDocument from "../components/legal-document";
import { legalInfo } from "../data/legal";

export const metadata = {
  title: "Mentions legales | Levana Wigs",
  description: "Mentions legales du site Levana Wigs."
};

export default function MentionsLegalesPage() {
  return (
    <LegalDocument
      title="Mentions legales"
      intro={`Derniere mise a jour : ${legalInfo.lastUpdate}.`}
    >
      <section>
        <h2>1. Editeur du site</h2>
        <p>
          Le site {legalInfo.domain} est edite par <strong>{legalInfo.brand}</strong>, specialise dans la
          vente de perruques premium, la reparation capillaire et les formations en ligne.
        </p>
        <ul>
          <li>Adresse : {legalInfo.address}</li>
          <li>Telephone : {legalInfo.phone}</li>
          <li>Email : {legalInfo.email}</li>
          <li>SIRET : {legalInfo.siret}</li>
          <li>RCS : {legalInfo.rcs}</li>
          <li>TVA intracommunautaire : {legalInfo.tva}</li>
        </ul>
      </section>
      <section>
        <h2>2. Responsable de publication</h2>
        <p>{legalInfo.director}</p>
      </section>
      <section>
        <h2>3. Hebergement</h2>
        <p>
          Le site est heberge par <strong>{legalInfo.host}</strong>, {legalInfo.hostAddress}.
        </p>
      </section>
      <section>
        <h2>4. Propriete intellectuelle</h2>
        <p>
          L&apos;ensemble des contenus (textes, visuels, logos, videos, tarifs) est protege par le droit
          d&apos;auteur. Toute reproduction sans autorisation ecrite prealable est interdite.
        </p>
      </section>
      <section>
        <h2>5. Contact</h2>
        <p>
          Pour toute question relative au site, contactez-nous a {legalInfo.email} ou au {legalInfo.phone}.
        </p>
      </section>
    </LegalDocument>
  );
}
