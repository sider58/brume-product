import "../styles/Navbar.css";
import "../styles/PopupUserArticles.css";
import heartIcon from "../../src/assets/icones/809459_heart_love_miscellaneous_romantic_icon.svg";
import cardIcon from "../../src/assets/icones/shopping-bag.png";
import PopupUserArticles from "./PopupUserArticles/PopupUserArticles";
import useTogglePopupStore from "../store/useTogglePopupStore";
import useAddArticleStore, { selectCardLength } from "../store/useAddArticleStore";
import { useShallow } from "zustand/react/shallow";


// Composant Navbar
// Affiche le logo, les icônes wishlist/panier et gère l'ouverture du popup utilisateur.
function Navbar() {
  // Récupère l'état et les actions du popup utilisateur via le store Zustand.
  const { isPopupOpen, popupType, openPopup, closePopup } = useTogglePopupStore(
    useShallow((s) => ({
      isPopupOpen: s.isPopupOpen,
      popupType: s.popupType,
      openPopup: s.openPopup,
      closePopup: s.closePopup,
    }))
  );

  // Gère le click sur une icône de la navbar (wishlist ou panier).
  // Ouvre ou ferme le popup selon l'état et le type d'icône cliquée.
  const handleNavbarIconClick = (type) => {
    if (isPopupOpen && popupType === type) {
      closePopup();
    } else {
      openPopup(type);
    }
  };

  // Composant affichant le logo SVG de la navbar.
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
  );

  // Composant affichant une icône de la navbar (wishlist ou panier).
  // Gère le clic pour ouvrir/fermer le popup utilisateur.
  const NavbarIcons = ({ type, img }) => {
    // Récupère les articles de la wishlist et la longueur du panier via le store.
    const wishlistLength = useAddArticleStore((s) => s.wishlistArticles.length);
    const cardLength = useAddArticleStore(selectCardLength);

    return (
      <div
        className={`navbar_${type}-icon trigger-popup`}
        onClick={() => handleNavbarIconClick(type)}
      >
        <img
          className="trigger-popup"
          src={img}
          alt={`${type}-icon`}
        />
        {type === "wishlist" ? (
          <div
            className={`wishlist-sum trigger-popup ${wishlistLength > 0 ? "added-to-wishlist" : ""}`}
          >
            {wishlistLength}
          </div>
        ) : (
          <div
            className={`card-sum trigger-popup ${cardLength > 0 ? "added-to-card" : ""}`}
          >
            {cardLength}
          </div>
        )}
      </div>
    );
  };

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
