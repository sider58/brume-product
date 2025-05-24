
// Au click sur btn page ou icone panier dans onglet wishlist, paff. Je pop ici
function HandleWishlistTab({target, img, elements, switchTab, id}) {

    /**** TOUTE LA GESTION DE L'ONGLET WISHLIST SE FERA ICI (AJOUT WISHLIST, AJOUT PANIER, SUPPRESSION) ****/

    // Définir la cible du click

    // Si button wishlist, alors:

        /**** PHASE DE RECUPERATION DE DATAS ****/

        // Récuperer les datas (titre, marque, prix, quantité)
        // Récupérer la size via le contenant qui a la classe "size-added" (ou non)
    
    // Si icone heart dans onglet panier, alors: 

        /**** PHASE DE RECUPERATION DE DATAS ****/

        // Récuperer les datas (titre, marque, prix, size, quantité)
    

    /**** (SI NON CREE) AJOUT D'UN ELEMENT ARTICLE DANS ETAT WISHLIST ****/

    /*** ARTICLE AJOUTé!!! ***/

    /*** On verra comment supprimé un article via l'etat plus tard ***/
    // On pourrait se baser sur un état boolean qui nous annoncerait le click sur le btn de suppresion,
    // trouver un moyen d'identifier l'article voulu et le supprimer de l'état wishlist (on pourrait se réferer à ce meme modele pour l'ajout au panier)

    /**** GESTION DU TOTAL ****/

    // Gestion de l'addition des articles, on utilise reducer qui additionnera pour chaque article : prix de l'article * quantité

    /**** MAJ DU COMPTEUR ICONE ET TEXTUEL (DANS ONGLET) ****/

    // Récupérer le nombre d'objet contenu dans l'etat et l'incruster dans le JSX
}

export default AddArticleToCard;
