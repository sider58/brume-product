import "../../../styles/FooterConditions.css";
import crossModal from "@assets/icones/icons8-effacer-grey.svg";

// Composant TermsAndConditions : affiche les termes et conditions générales
function TermsAndConditions({ closeModal }) {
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
            <div className="fp_termsaconditions">
                <h1>Termes et Conditions</h1>

                <h2>Commande</h2>
                <p>Pour faire des achats avec nous, vous devez avoir au moins 16 ans et être autorisé à 
                    utiliser l'un des modes de paiement que nous acceptons. L'achat doit être effectué à votre
                    nom. Lorsque vous passez une commande, vous recevrez un email confirmant que nous
                    avons bien reçu votre commande. Nous effectuons ensuite une pré-autorisation de routine 
                    pour vérifier que le paiement est approuvé. Ensuite, un accord est créé sur la base de ces
                    conditions. Vous aurez peut-être l'occasion de annuler votre commande pendant une courte 
                    période après sa soumission. Si nous avons déjà emballé votre commande, ce n'est plus 
                    possible. Ensuite, vous devez retourner votre commande et re-commander. Toutes les
                    commandes sont soumises à disponibilité. Mais ne t'inquiète pas, en cas de problème avec
                    une commande, nous vous contacterons. Dans de rares cas, nous pouvons être amenés à 
                    refuser ou à annuler une commande, ou à fermer ou geler un compte (même si nous avons 
                    préalablement confirmé votre commande) - par exemple. si nous pensons que quelque chose 
                    devient fou avec une commande ou un compte. Si cela vous arrive et que vous pensez que 
                    nous avons commis une erreur, veuillez ne pas vous énerver, mais contactez-nous à 
                    *******@brumeorganization.fr ou au 0498****** . Nous serons heureux de discuter 
                    de la question avec vous.
                </p>

                <h3>Paiement</h3>
                <p>Nos options de paiement peuvent varier en fonction de votre pays d'achat. Lors du paiement 
                    par carte de débit ou de crédit, le prix d'achat sera réservé sur votre carte au moment de la 
                    commande ("autorisation"). Le tirage effectif sur votre carte aura lieu lorsque nous vous
                    enverrons les articles. 
                    <span>
                    Au Danemark, en Finlande, en Norvège et en Suède, vous pouvez payer avec *****. Lorsque 
                    vous payez via *****, vous faites vos achats en toute sécurité, facilement et sans payer avant d'avoir reçu votre
                    commande. Le délai de paiement est de 14 jours à compter de l'envoi de vos articles et vous pouvez payer en partie
                    si vous créez un compte ******. Lors de la commande avec facture, aucun frais de facture n'est ajouté. Si vous 
                    oubliez de payer, il y aura des frais de rappel légaux et des intérêts de retard, conformément aux conditions de chaque mode de paiement. 
                    Au moment de l’achat, une vérification de crédit est effectuée, ce qui signifie dans certains cas qu’un rapport de crédit est établi. 
                    Vous recevez ensuite une copie du rapport de solvabilité par courrier. Les données personnelles sont traitées conformément à la législation en vigueur et ****** 
                    traite les données personnelles afin d'effectuer l'analyse de la clientèle, l'identification, le contrôle du crédit et le marketing. 
                    Les numéros personnels sont utilisés comme numéros de client à des fins de gestion des clients. En savoir plus sur www.******.com.
                    </span>

                    <span>
                    Dans tous les pays, à l'exception du Danemark, de la Finlande, la Norvège et la Suède, vous pouvez payer avec *****. 
                    Lorsque vous payez via *****, vous faites vos achats en toute sécurité, facilement et l’argent est tiré lorsque nous 
                    expédions vos marchandises. Les informations partagées avec les banques sont envoyées cryptées et votre numéro de carte 
                    est protégé par un système certifié conforme aux normes de sécurité de l'émetteur de la carte. Les données personnelles sont 
                    traitées conformément à la législation en vigueur et ***** les traite afin de réaliser l'analyse de la clientèle, l'identification, 
                    le contrôle du crédit et le marketing. En savoir plus sur www.*****.com.
                    </span>
                    
                    <span>
                    Dans tous les pays, à l'exception d’Islande, vous pouvez payer avec ******. Lorsque vous payez via *****, vous effectuez vos achats 
                    en toute sécurité, facilement et l'argent est prélevé lors de l'expédition de vos marchandises. Les données personnelles sont traitées 
                    conformément à la législation en vigueur, et ****** les utilise pour effectuer l'analyse du client, l'identification, le contrôle du crédit et 
                    le marketing. En savoir plus sur www.******.com.
                    </span>
                </p>

                <h4>Prix et descriptions de articles</h4>
                <p>Il se passe beaucoup de choses ici, au siège social de *******, et il arrive parfois que nous affichions un prix incorrect ou que nous 
                    décrivions un article de manière incorrecte. Si nous découvrons une erreur concernant l'un des articles que vous avez commandés, nous vous 
                    en informerons dès que nous le pourrons et vous donnerons la possibilité de confirmer votre commande à nouveau (au juste prix) ou de l'annuler. 
                    En fonction du mode de livraison et de l'adresse de livraison choisis, des frais peuvent être facturés pour la livraison. Tous les frais seront 
                    clairement indiqués lorsque vous vous rendrez à la caisse et sont inclus dans le montant total. Les prix incluent la TVA.
                </p>
            </div>
        </div>

        {/* Overlay semi-transparent pour la fermeture */}
        <div className="art-overlay" onClick={closeModal}></div>
      </>
    );
  }

export default TermsAndConditions;