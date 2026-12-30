import { Fragment } from "react";
import { ArticleDetail, ArticleDetailSegment } from "./InfosComponents"

// Composant contenant chacun des onglets de details d'un article
export const InfosDetails = ({ details }) => {
    const renderItems = (items) => (
        <p>
            {items.map((item, index) => (
                <Fragment key={`detail-item-${index}`}>
                    {item}
                    {index < items.length - 1 && <br />}
                </Fragment>
            ))}
        </p>
    );

    return (
        <div className="art-details">
            <ArticleDetail
                typeToggle={details.article.typeToggle}
                title={details.article.title}
            >
                {renderItems(details.article.items)}
            </ArticleDetail>

            <ArticleDetail
                typeToggle={details.credits.typeToggle}
                title={details.credits.title}
            >
                {renderItems(details.credits.items)}
            </ArticleDetail>

            <ArticleDetail
                className="art-detail-rl"
                typeToggle="shippingReturnToggle"
                title="* Retours et livraisons"
            >
                <ArticleDetailSegment title="Expédition de votre colis">
                    <p>
                        Les colis sont généralement expédiés dans un délai de 2 jours après réception du paiement. Ils sont expédiés via Colissimo en France et via La Poste à l'international avec un numéro de suivi et remis sans signature. Veuillez nous contacter avant de choisir ce mode de livraison, car il induit des frais supplémentaires. Quel que soit le mode de livraison choisi, nous vous envoyons un lien pour suivre votre colis en ligne.
                        <span>Les frais d'expédition incluent les frais de préparation et d'emballage ainsi que les frais de port. Les frais de préparation sont fixes, tandis que les frais de transport varient selon le poids total du colis. Nous vous recommandons de regrouper tous vos articles dans une seule commande. Nous ne pouvons regrouper deux commandes placées séparément et des frais d'expédition s'appliquent à chacune d'entre elles. Votre colis est expédié à vos propres risques, mais une attention particulière est portée aux objets fragiles.</span>
                    </p>
                </ArticleDetailSegment>
                <ArticleDetailSegment title="Echanges et Remboursements">
                    <p>
                        Vous aimeriez retourner un article qui ne vous plaît plus ? Nous comprenons que, parfois, il arrive qu'un article ne fonctionne tout simplement pas pour vous et que vous souhaitiez récupérer votre argent.
                        <span>Si vous revenez dans les 365 jours suivant leur réception, nous vous rembourserons le montant total de vos articles selon le mode de paiement initial. Nous nous efforçons de vous rembourser dans les 14 jours suivant la réception du retour. Après cela ? Nous ne pouvons pas accepter les retours de biens non désirés après l'expiration du délai imparti pour les retours. Si vous essayez de faire un retour plus tard, nous risquons de vous retourner le colis et vous demander de couvrir les frais de livraison.</span>
                    </p>
                </ArticleDetailSegment>
            </ArticleDetail>
        </div>
    );
};