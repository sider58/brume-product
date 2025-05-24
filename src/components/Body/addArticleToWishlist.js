// import cardIcon from "../../assets/icones/card-outlined-shopping-svgrepo-com.svg";
// import imgHeartFull from "../../assets/icones/heart-svgrepo-com.svg";

// // Gestion de l'ajout d'un article dans la wishlist
// function addArticleToWishlist(target, id, img, elements, switchTab, fadePopup) {
//   // Compteur sur l'icone wishlist sur la navbar
//   const navbarWishlistCount = document.querySelector(".wishlist-sum");

//   // Données sur l'article depuis la rubrique Infos
//   const sizeButtons = elements.current["pp-size"];
//   const productBrand = elements.current["product-brand"].textContent;
//   const productTitle = elements.current["product-title"].textContent;
//   const productPrice = elements.current["product-price"].textContent;
//   const productColor = elements.current["product-color"].textContent;

//   // Tableau qui va contenir toutes infos sur l'article
//   const wishlistProductInfos = [];

//   // Si l'article n'a pas encore été ajouté dans la wishlist
//   if (
//     !Array.from(
//       document.querySelectorAll(".popup-body-wishlist .popup-art")
//     ).some((art) => art.classList.contains(`${id}`))
//   ) {
//     /***** COLLECTE D'INFORMATIONS *****/

//     let productSize = "";

//     // Si la source du click est le bouton wishlist
//     if (target.tagName === "BUTTON") {
//       // Si une taille a été selectionné avant le click
//       if (sizeButtons.querySelector("p.size-added")) {
//         productSize = sizeButtons.querySelector("p.size-added").textContent;

//         // Ajout d'infos dans wishlistProductInfos dont la taille fournie
//         wishlistProductInfos.length === 0 &&
//           wishlistProductInfos.push(
//             img,
//             productBrand,
//             productTitle,
//             productSize,
//             productPrice,
//             productColor
//           );
//       } else {
//         // Ajout d'infos dans wishlistProductInfos sans taille fournie
//         wishlistProductInfos.length === 0 &&
//           wishlistProductInfos.push(
//             img,
//             productBrand,
//             productTitle,
//             productPrice,
//             productColor
//           );
//       }
//     }

//     // Au click depuis une icone coeur à partir de l'onglet wishlist
//     else {
//       // Recuperation de données sur l'article depuis l'onglet wishlist
//       const productBrand = target
//         .closest(".popup-art")
//         .querySelector(".popup-art-brand").textContent;
//       const productTitle = target
//         .closest(".popup-art")
//         .querySelector(".popup-art-title").textContent;
//       productSize = target
//         .closest(".popup-art")
//         .querySelector(".popup-art-size").textContent;
//       const productColor = target
//         .closest(".popup-art")
//         .querySelector(".popup-art-color").textContent;
//       const productPrice = target
//         .closest(".popup-art")
//         .querySelector(".popup-art-price").textContent;

//       // Ajout d'infos dans wishlistProductInfos
//       wishlistProductInfos.length === 0 &&
//         wishlistProductInfos.push(
//           img,
//           productBrand,
//           productTitle,
//           productSize,
//           productColor,
//           productPrice
//         );
//     }

//     /***** INCRUSTATION DE DONNEES DANS DU CONTENU HTML *****/

//     // Tailles contenu en tant qu'options dans le selecteur de tailles de l'article avant ajout au panier (coté article wishlist)
//     const allSizes = Array.from(sizeButtons.querySelectorAll("p"))
//       .map((size) => {
//         return `<div>${size.textContent}</div>`;
//       })
//       .join("");

//     // Block reunissant le selecteur de tailles de l'article puis l'icone d'ajout au panier (onglet wishlist)
//     const htmlSelectWishlistTab = `
//         <div class="popup-wishlist_select-add-to-card">
//             <div class="select-popup-wishlist">
//                 <div class="select-popup_current">
//                     <p>${productSize !== "" ? productSize : ""}</p>
//                 </div>
//                 <div class="select-popup_size-options">
//                     ${allSizes}
//                 </div>
//             </div>
//             <img class="popup-wishlist-to-card" src=${cardIcon} alt="wishlist-to-card-btn"/>
//         </div>`;

//     // Futur article contenu dans la wishlist
//     const htmlArticleContent = `
//         <div class="popup-art ${id}">
//             <div class="popup-art-detail1">
//                 <img class="popup-art-img" src=${img} alt="popup-art-img">
//                 <div class="popup-art-infos">
//                     <p class="popup-art-brand">${productBrand}</p>
//                     <p class="popup-art-title">${productTitle}</p>
//                     <p class="popup-art-size">${productSize}</p>
//                     <div class="popup-art-div-color">
//                         <div ${
//                           productColor.toUpperCase() === "ALTERNATIVE"
//                             ? 'class="alt-color"'
//                             : ""
//                         } style="background-color: ${getColorHex(
//       productColor.toUpperCase()
//     )}">ALT</div>
//                         <p class="popup-art-color">${productColor}</p>
//                     </div>
//                     <p class="popup-art-price">${productPrice}</p>
//                 </div>
//             </div>
//             <div class="popup-art-detail2">
//                 <div class="popup-art-w-buttons">
//                     <img class="popup-add-to-wishlist-button heart-full" src=${imgHeartFull} alt="heart-full-icon"/>
//                 </div>

//                 ${htmlSelectWishlistTab}
//                 <p class="popup-art-remove">Remove</p>
//             </div>
//         </div>`;

//     // Insertion de l'article dans la wishlist
//     document
//       .querySelector(".popup-body-wishlist")
//       .insertAdjacentHTML("beforeend", htmlArticleContent);

//     // La taille sélectionné dans la rubrique Infos est réinitialisé a son état initial
//     document.querySelectorAll(".size-added").length > 0 &&
//       document
//         .querySelectorAll(".size-added")
//         .forEach((element) => element.classList.remove("size-added"));

//     /***** MAJ DU COMPTEUR SUR L'ICONE WISHLIST ET DANS L'ONGLET WISHLIST *****/

//     // Incrémentation du compteur sur l'icone wishlist
//     navbarWishlistCount.textContent =
//       parseInt(navbarWishlistCount.textContent, 10) + 1;

//     if (!navbarWishlistCount.classList.contains("added-to-wishlist")) {
//       navbarWishlistCount.classList.add("added-to-wishlist");
//       document.querySelector(".popup-wishlist-count").textContent = "1 ARTICLE";
//     } else {
//       document.querySelector(
//         ".popup-wishlist-count"
//       ).textContent = `${navbarWishlistCount.textContent} ARTICLES`;
//     }

//     /***** MAJ DE L'ICONE COEUR *****/

//     if (target.tagName === "IMG") {
//       // Après l'ajout d'un article à la wishlist, le coeur initialement clické se remplit
//       target.setAttribute("src", imgHeartFull);
//       setTimeout(
//         () =>
//           target.classList.contains("heart-empty") &&
//           target.classList.replace("heart-empty", "heart-full")
//       );
//     }

//     document.querySelectorAll(".popup-body-card .popup-art").forEach((art) => {
//       // Si ce meme article est trouvé dans l'onglet card via son id, alors son icone coeur sera rempli
//       if (
//         art.classList[1].includes(id) &&
//         document.querySelector(`.popup-body-wishlist .${id}`)
//       ) {
//         art
//           .querySelector(".popup-add-to-wishlist-button")
//           .setAttribute("src", imgHeartFull);
//         art
//           .querySelector(".popup-add-to-wishlist-button")
//           .setAttribute("alt", "heart-full-icon");

//         art
//           .querySelector(".popup-add-to-wishlist-button")
//           .classList.contains("heart-empty") &&
//           art
//             .querySelector(".popup-add-to-wishlist-button")
//             .classList.replace("heart-empty", "heart-full");
//       }
//     });

//     // MAJ et affichage du popup via switchTab + Effet de cloture sur popup dès 3s d'inactivité via fadePopup
//     switchTab();
//     fadePopup();
//   } else {
//     /***** MAJ DE LA TAILLE D'UN ARTICLE SI NULL DANS L'ONGLET WISHLIST *****/

//     // Taille sélectionné par l'utilisateur depuis la rubrique Infos
//     const choosenSize = sizeButtons.querySelector(".size-added");

//     // Si choosenSize et que la taille de l'article dans l'onglet wishlist popup est bien null
//     if (
//       choosenSize &&
//       document.querySelector(`.${id} .popup-art-size`).textContent == ""
//     ) {
//       document.querySelector(`.${id} .popup-art-size`).textContent =
//         choosenSize.textContent;
//       document.querySelector(`.${id} .select-popup_current p`).textContent =
//         choosenSize.textContent;
//     }

//     // MAJ et affichage du popup via switchTab + Effet de cloture sur popup dès 3s d'inactivité via fadePopup
//     switchTab();
//     fadePopup();
//   }
// }

// export default addArticleToWishlist;
