
// Au click sur btn page ou icone panier dans onglet wishlist, paff. Je pop ici
function HandleCardTab({target, img, elements, switchTab, id}) {

    /**** TOUTE LA GESTION DU PANIER SE FERA ICI (AJOUT PANIER, AJOUT WISHLIST, SUPPRESSION) ****/

    // Définir la cible du click

    // Si button panier, alors:

        /**** PHASE DE RECUPERATION DE DATAS ****/

        // Récuperer les datas (titre, marque, prix, quantité)
        // Récupérer la size via le contenant qui a la classe "size-added"
    
    // Si icone panier dans onglet wishlist, alors: 

        /**** PHASE DE RECUPERATION DE DATAS ****/

        // Récuperer les datas (titre, marque, prix, size, quantité)
        // Récuperer la size    

    /**** (SI NON CREE) CREATION D'UN ELEMENT ARTICLE ****/

    /*** AJOUT DES DONNEES DANS L'ETAT CARD ***/

    /**** SI ELEMENT ARTICLE DEJA CREE ****/

    // On retrouve l'article et on lui incrémente sa quantité

    /*** On verra comment supprimé un article via l'etat plus tard ***/
    // On pourrait se baser sur un état boolean qui nous annoncerait le click sur le btn de suppresion,
    // trouver un moyen d'identifier l'article voulu et le supprimer de l'état wishlist (on pourrait se réferer à ce meme modele pour l'ajout à la wishlist)

    /**** GESTION DU TOTAL ****/

    // Gestion de l'addition des articles, on utilise reducer qui additionnera pour chaque article : prix de l'article * quantité

    /**** MAJ DU COMPTEUR ICONE ET TEXTUEL (DANS ONGLET) ****/

    // Récupérer le nombre d'objet contenu dans l'etat et l'incruster dans le JSX
}

export default HandleCardTab;
