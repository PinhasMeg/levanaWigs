import LegalDocument from "../components/legal-document";
import { legalInfo } from "../data/legal";

export const metadata = {
  title: "Conditions generales de vente | Levana Wigs",
  description: "Conditions generales de vente Levana Wigs."
};

export default function CgvPage() {
  return (
    <LegalDocument
      title="Conditions generales de vente"
      intro={`Les presentes CGV s'appliquent aux ventes realisees sur ${legalInfo.domain}. Derniere mise a jour : ${legalInfo.lastUpdate}.`}
    >
      <section>
        <h2>1. Objet</h2>
        <p>
          Les presentes conditions generales de vente (CGV) regissent les relations contractuelles entre{" "}
          {legalInfo.brand} et toute personne physique ou morale effectuant un achat sur le site.
        </p>
      </section>
      <section>
        <h2>2. Produits et services</h2>
        <p>
          Le site propose des perruques, des prestations de reparation (grille tarifaire indicative) et des
          formations en ligne. Les photographies sont presentees a titre illustratif ; de legeres
          variations de couleur ou de finition peuvent exister.
        </p>
      </section>
      <section>
        <h2>3. Prix</h2>
        <p>
          Les prix sont indiques en euros TTC sauf mention contraire. {legalInfo.brand} se reserve le droit
          de modifier ses tarifs ; le prix applicable est celui affiche au moment de la validation de la
          commande.
        </p>
      </section>
      <section>
        <h2>4. Commande et paiement</h2>
        <p>
          La validation du panier constitue une offre d&apos;achat. Le contrat est conclu apres confirmation du
          paiement. Les moyens de paiement acceptes sont indiques lors du checkout (carte bancaire, PayPal
          selon disponibilite). Le module de paiement actuellement presente sur le site est une demonstration
          technique.
        </p>
      </section>
      <section>
        <h2>5. Livraison</h2>
        <p>
          Les delais de livraison sont communiques a la validation de commande. En cas de retard, le client
          sera informe. Le risque de perte ou d&apos;endommagement est transfere a la reception du colis.
        </p>
      </section>
      <section>
        <h2>6. Droit de retractation</h2>
        <p>
          Conformement au Code de la consommation, le client dispose d&apos;un delai de 14 jours pour exercer son
          droit de retractation, sauf exceptions legales (produits personnalises, scelles pour hygiene
          deja ouverts, etc.). Les modalites de retour seront precisees sur la confirmation de commande.
        </p>
      </section>
      <section>
        <h2>7. Garanties</h2>
        <p>
          Les produits beneficient des garanties legales de conformite et contre les vices caches. Pour les
          prestations de reparation, un devis prealable peut etre etabli selon l&apos;etat du produit confie.
        </p>
      </section>
      <section>
        <h2>8. Responsabilite</h2>
        <p>
          {legalInfo.brand} ne saurait etre tenue responsable en cas de force majeure ou de dysfonctionnement
          independant de sa volonte (reseau, hebergeur). La responsabilite est limitee au montant de la
          commande concernée.
        </p>
      </section>
      <section>
        <h2>9. Donnees personnelles</h2>
        <p>
          Les donnees collectees sont traitees selon notre politique de confidentialite disponible sur le
          site.
        </p>
      </section>
      <section>
        <h2>10. Litiges</h2>
        <p>
          En cas de litige, une solution amiable sera recherchee. A defaut, les tribunaux francais seront
          competents. Le consommateur peut recourir a la mediation de la consommation ou a la plateforme
          europeenne de reglement en ligne des litiges.
        </p>
      </section>
      <section>
        <h2>11. Contact</h2>
        <p>
          Service client : {legalInfo.email} — {legalInfo.phone} — {legalInfo.address}.
        </p>
      </section>
    </LegalDocument>
  );
}
