import "../../../styles/FooterConditions.css";
import crossModal from "@assets/icones/icons8-effacer-grey.svg";

// Composant LivraisonsEtRetours : affiche les informations sur les livraisons et retours
function LivraisonsEtRetours({ closeModal }) {
  return (
    <>
      {/* Bouton de fermeture */}
      <img
        className="cross-modal"
        src={crossModal}
        onClick={closeModal}
        alt="close-modal"
      />

        {/***** TEMPLATE *****/}
        <div className="footer-block footer-paragraphs">
            <div className="fp_deliveryareturns">
                <h1>Livraisons et Retours</h1>

                <h2>Expédition de votre colis</h2>
                <p>Les colis sont généralement expédiés dans un délai de 2 jours après réception du paiement. 
                    Ils sont expédiés via Colissimo en France et via La Poste à l'international avec un numéro 
                    de suivi et remis sans signature. Veuillez nous contacter avant de choisir ce mode de 
                    livraison, car il induit des frais supplémentaires. Quel que soit le mode de livraison choisi, 
                    nous vous envoyons un lien pour suivre votre colis en ligne.
                    <span>
                    Les frais d'expédition incluent les frais de préparation et d'emballage ainsi que les frais de 
                    port. Les frais de préparation sont fixes, tandis que les frais de transport varient selon le 
                    poids total du colis. Nous vous recommandons de regrouper tous vos articles dans une seule 
                    commande. Nous ne pouvons regrouper deux commandes placées séparément et des frais 
                    d'expédition s'appliquent à chacune d'entre elles. Votre colis est expédié à vos propres 
                    risques, mais une attention particulière est portée aux objets fragiles.
                    </span>
                    <span>
                    Les dimensions des boîtes sont appropriées et vos articles sont correctement protégés.
                    </span>
                </p>

                <h3>Echanges et Remboursements</h3>
                <p>Vous aimeriez retourner un article qui ne vous plaît plus ? Nous comprenons que, parfois, il 
                    arrive qu'un article ne fonctionne tout simplement pas pour vous et que vous souhaitiez 
                    récupérer votre argent. Ne vous inquiétez pas, tant que les articles sont dans leur état 
                    d'origine, nous pouvons accepter les retours sous réserve des règles ci-dessous. Si vous 
                    revenez dans les 365 jours suivant leur réception, nous vous rembourserons le montant 
                    total de vos articles selon le mode de paiement initial. Nous nous efforçons de vous 
                    rembourser dans les 14 jours suivant la réception du retour. Après cela? nous ne pouvons 
                    pas accepter les retours de biens non désirés après l'expiration du délai imparti pour les 
                    retours. Si vous essayez de faire un retour plus tard, nous pouvons vous retournez les colis 
                    et vous demander de couvrir les frais de livraison. Condition d'origine Bien sûr, il est bon 
                    d'essayer les articles que vous feriez dans un magasin, mais veuillez ne pas les utiliser. 
                    S'ils nous sont retournés et qu'ils sont endommagés, utilisés ou dans un état incorrect, 
                    vous ne pourrez pas obtenir un remboursement intégral et nous devrons peut-être vous les 
                    retourner (et vous demander de couvrir les frais d'expédition). Toutes les articles sont 
                    inspectées au retour. Toutes les articles doivent être renvoyées dans leur état d'origine 
                    et dans leur emballage d'origine (si possible).

                    <span>
                        Utilisation raisonnable si nous remarquons un modèle inhabituel de retours qui ne 
                        semblent pas corrects, par exemple. Si nous soupçonnons que quelqu'un utilise réellement ses 
                        achats et les retourne ou commande et restitue de grandes quantités de articles 
                        (beaucoup plus que même le client le plus fidèle de ****** commanderait), il se peut 
                        que nous devions fermer le compte et les autres comptes y sont associés. Si cela vous arrive et 
                        que vous pensez que nous avons commis une erreur, veuillez nous contacter afin que nous puissions 
                        parler de la situation avec vous.
                    </span>
                    
                    <span>
                        Droit de rétractation La loi vous accorde un droit de rétractation de 14 jours. 
                        Vous n'avez pas besoin de donner une raison, mais si vous regrettez un achat en vertu du droit 
                        de rétractation, nous vous demandons de nous contacter. Nous vous rembourserons dans les 14 jours suivant 
                        la réception des articles. Si vous retournez les articles après 14 jours, vous n'avez pas besoin de nous en informer. 
                        Vous recevrez de l'argent pour les articles jusqu'à 365 jours après l'achat. Rappelez-vous que les articles doivent être dans 
                        leur état d'origine et dans leur emballage d'origine (si possible).
                    </span>
                </p>
            </div>
        </div>

        {/* Overlay semi-transparent pour la fermeture */}
        <div className="art-overlay" onClick={closeModal}></div>
      </>
    );
  }

export default LivraisonsEtRetours;