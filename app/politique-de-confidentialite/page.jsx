import LegalDocument from "../components/legal-document";
import { legalInfo } from "../data/legal";

export const metadata = {
  title: "Politique de confidentialite | Levana Wigs",
  description: "Politique de confidentialite et protection des donnees personnelles Levana Wigs."
};

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalDocument
      title="Politique de confidentialite"
      intro={`Cette politique explique comment ${legalInfo.brand} traite vos donnees personnelles conformement au RGPD. Derniere mise a jour : ${legalInfo.lastUpdate}.`}
    >
      <section>
        <h2>1. Responsable du traitement</h2>
        <p>
          <strong>{legalInfo.brand}</strong> — {legalInfo.email} — {legalInfo.phone} — {legalInfo.address}.
        </p>
      </section>
      <section>
        <h2>2. Donnees collectees</h2>
        <p>Nous pouvons collecter les categories de donnees suivantes :</p>
        <ul>
          <li>Identite et coordonnees : nom, email, telephone, ville (formulaire de contact).</li>
          <li>Donnees de commande : produits selectionnes, montants, historique panier (demonstration).</li>
          <li>Donnees techniques : adresse IP, type de navigateur, pages consultees.</li>
          <li>Preferences cookies : choix d&apos;acceptation ou de refus.</li>
        </ul>
      </section>
      <section>
        <h2>3. Finalites et bases legales</h2>
        <ul>
          <li>Repondre a vos demandes de contact (interet legitime / mesures precontractuelles).</li>
          <li>Gestion des commandes et du service client (execution du contrat).</li>
          <li>Securite et amelioration du site (interet legitime).</li>
          <li>Mesure d&apos;audience, sous reserve de votre consentement (article 6.1.a RGPD).</li>
        </ul>
      </section>
      <section>
        <h2>4. Duree de conservation</h2>
        <ul>
          <li>Messages de contact : 24 mois maximum apres le dernier echange.</li>
          <li>Donnees de commande : 10 ans pour les obligations comptables.</li>
          <li>Cookies : selon la duree indiquee dans la politique cookies.</li>
        </ul>
      </section>
      <section>
        <h2>5. Destinataires</h2>
        <p>
          Vos donnees peuvent etre transmises a nos prestataires techniques (hebergement, messagerie,
          paiement le cas echeant) strictement pour les finalites decrites. Aucune revente de donnees a des
          tiers.
        </p>
      </section>
      <section>
        <h2>6. Vos droits</h2>
        <p>Conformement au RGPD, vous disposez des droits suivants :</p>
        <ul>
          <li>Acces, rectification, effacement</li>
          <li>Limitation et opposition au traitement</li>
          <li>Portabilite des donnees</li>
          <li>Retrait du consentement a tout moment</li>
          <li>Introduction d&apos;une reclamation aupres de la CNIL (www.cnil.fr)</li>
        </ul>
        <p>
          Pour exercer vos droits : {legalInfo.email}. Nous repondrons sous un delai maximal d&apos;un mois.
        </p>
      </section>
      <section>
        <h2>7. Securite</h2>
        <p>
          Nous mettons en oeuvre des mesures techniques et organisationnelles adaptees pour proteger vos
          donnees contre l&apos;acces non autorise, la perte ou l&apos;alteration.
        </p>
      </section>
    </LegalDocument>
  );
}
