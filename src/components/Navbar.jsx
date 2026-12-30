import "../styles/Navbar.css";
import "../styles/PopupUserArticles.css";
import logo from "@assets/icones/brume.svg";
import heartIcon from "../../src/assets/icones/809459_heart_love_miscellaneous_romantic_icon.svg";
import cardIcon from "../../src/assets/icones/shopping-bag.png";
import PopupUserArticles from "./PopupUserArticles/PopupUserArticles";
import useTogglePopupStore from "../store/useTogglePopupStore";
import useAddArticleStore, { selectCardLength, selectWishlistLength } from "../store/useAddArticleStore";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

// Composant affichant une icône de la navbar (wishlist ou panier) et son compteur.
// Le clic ouvre/ferme le popup utilisateur via l'action togglePopup du store.
const NavbarIcon = ({ type, img, count }) => {
  const togglePopup = useTogglePopupStore((s) => s.togglePopup);

  return (
    <div
      className={`navbar_${type}-icon trigger-popup`}
      onClick={() => togglePopup(type)}
    >
      <img
        className="trigger-popup"
        src={img}
        alt={`${type}-icon`}
      />
      <div className={clsx(`${type}-sum trigger-popup`, 
        { [`added-to-${type}`]: count > 0 })}>
        {count}
      </div>
    </div>
  );
};

// Composant Navbar
// Affiche le logo, les icônes wishlist/panier et le popup utilisateur.
function Navbar() {
  // Compteurs issus du store 
  // (sélecteurs renvoyant des nombres : re-render seulement si la valeur change)
  const wishlistLength = useAddArticleStore(selectWishlistLength);
  const cardLength = useAddArticleStore(selectCardLength);

  // Données de scroll pour y manipuler la position de la navbar
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  // Usage: rabattement vers le haut de la scrollbar au défilement vers le bas et inversement
  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      console.log(currentScrollY, lastScrollY.current)

      if(currentScrollY <= 80 || currentScrollY < lastScrollY.current) {
        setIsVisible(true);
      } else if(currentScrollY > lastScrollY.current) {
        setIsVisible(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Si popup est ouvert la navbar sera fixé
  const isPopupOpen = useTogglePopupStore(s => s.isPopupOpen)

  return (
    <>
      <div className="navbar-shell">
        <nav className={clsx("navbar-container", { "navbar-container--hidden": !isVisible && !isPopupOpen })}>
          <main className="navbar">
            {/* Bloc logo */}
            <div className="navbar_logo">
              <a href="#">
                <img src={logo} alt="brume" />
              </a>
            </div>

            {/* Bloc icônes wishlist et panier */}
            <div className="navbar_right-block">
              <NavbarIcon type="wishlist" img={heartIcon} count={wishlistLength} />
              <NavbarIcon type="card" img={cardIcon} count={cardLength} />
            </div>
          </main>

          {/* Popup utilisateur (wishlist/panier) */}
          <PopupUserArticles />
        </nav>
      </div>
    </>
  );
}

export default Navbar;
