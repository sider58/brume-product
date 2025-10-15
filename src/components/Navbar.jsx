import "../styles/Navbar.css";
import "../styles/popupUserArticles.css";
import heartIcon from "../../src/assets/icones/809459_heart_love_miscellaneous_romantic_icon.svg";
import cardIcon from "../../src/assets/icones/shopping-bag.png";
import { useRef, useState, useEffect } from "react";
import PopupUserArticles from "./Body/PopupUserArticles/pages/PopupUserArticles";
import useTogglePopupStore from "../store/useTogglePopupStore";

// Composant Navbar principal de l'application.
// Affiche le logo, les icônes wishlist/panier et gère l'ouverture du popup utilisateur.
function Navbar() {

  // Objet pour stocker les références DOM des éléments de la navbar.
  const elements = useRef({});

  // Fonction pour associer une clé à une référence DOM.
  const setRef = (key) => (e) => {
    elements.current[key] = e;
  };

  // Récupère l'état et les actions du popup utilisateur via le store.
  const { isPopupOpen, popupType, openPopup, closePopup } =
    useTogglePopupStore();

  // Gère le clic sur une icône de la navbar (wishlist ou panier).
  // Ouvre ou ferme le popup selon l'état et le type d'icône cliquée.
  const handleNavbarIconClick = (type, iconElement) => {
    if (isPopupOpen && popupType == type) {
      closePopup();
    } else {
      openPopup(type, iconElement.currentTarget);
    }
  };

  // Composant pour afficher le logo SVG de la navbar.
  const NavbarLogo = () => (
    <a href="#">
      {/* SVG du logo "brume" */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        width="193"
        height="98"
        viewBox="0 0 193 98"
      >
        <defs>
          <filter
            id="brume-black"
            x="0"
            y="0"
            width="193"
            height="98"
            filterUnits="userSpaceOnUse"
          >
            <feOffset dy="3" input="SourceAlpha" />
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feFlood floodOpacity="0.161" />
            <feComposite operator="in" in2="blur" />
            <feComposite in="SourceGraphic" />
          </filter>
        </defs>
        <g
          id="brume-logo-black"
          transform="matrix(1, 0, 0, 1, 0, 0)"
          filter="url(#brume-black)"
        >
          <text
            id="brume-2"
            data-name="brume"
            transform="translate(9 72)"
            fontSize="65"
            fontFamily="Impact"
          >
            <tspan x="0" y="0">
              brume
            </tspan>
          </text>
        </g>
      </svg>
    </a>
  )

  // Composant pour afficher une icône de la navbar (wishlist ou panier).
  // Gère le ref et le clic pour ouvrir/fermer le popup utilisateur.
  const NavbarIcons = ({type, img}) => (
    <div
      ref={setRef(`${type}-icon`)}
      className={`navbar_${type}-icon trigger-popup`}
      onClick={(e) => handleNavbarIconClick(type, e)}
    >
      <img
        className="trigger-popup"
        src={img}
        alt= {`${type}-icon`}
      />
      <div
        ref={setRef(`${type}-icon-count`)}
        className={`${type}-sum trigger-popup`}
      >
        0
      </div>
    </div>
  )

  return (
    <>
      <nav>
        <main className="navbar">
          {/* Bloc logo */}
          <div className="navbar_logo">
            <div className="div-logo">
              <NavbarLogo />
            </div>
          </div>

          {/* Bloc icônes wishlist et panier */}
          <div className="navbar_right-block">
            <NavbarIcons type="wishlist" img={heartIcon} />
            <NavbarIcons type="card" img={cardIcon} />
          </div>
        </main>

        {/* Popup utilisateur (wishlist/panier) */}
        <PopupUserArticles />
      </nav>
    </>
  );
}

export default Navbar;
