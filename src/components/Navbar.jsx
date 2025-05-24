import "../styles/Navbar.css";
import "../styles/popupUserArticles.css";
import heartIcon from "../../src/assets/icones/809459_heart_love_miscellaneous_romantic_icon.svg";
import cardIcon from "../../src/assets/icones/shopping-bag.png";
import { useRef, useState, useEffect } from "react";
import PopupUserArticles from "./Body/PopupUserArticles";
import PopupArticlesProvider, {
  usePopupArticlesContext,
} from "../context/PopupArticlesContext";
import useTogglePopupStore from "../store/useTogglePopupStore";

function Navbar() {
  // const useDataStore = create((set) => ({
  //   id: 15265,
  //   brand: null,
  // }));

  // const id = useDataStore((useDataStore) => useDataStore.id);
  // const brand = useDataStore((useDataStore) => useDataStore.brand);

  // console.log(id, brand)

  const elements = useRef({});

  const setRef = (key) => (e) => {
    elements.current[key] = e;
  };

  const { isPopupOpen, popupType, openPopup, closePopup } =
    useTogglePopupStore();

  const handleNavbarIconClick = (type, iconElement) => {
    if (isPopupOpen && popupType == type) {
      // console.log()
      closePopup();
    } else {
      console.log("else");
      openPopup(type, iconElement.currentTarget);
    }
  };

  // const elementsToExport = useRef({})

  // useEffect(() => {
  //     if(elements.current) {
  //         elementsToExport.current = {
  //             wishlistIconCount: elements.current['wishlist-icon-count'],
  //             cardIconCount: elements.current['card-icon-count'],
  //         }
  //     }
  // }, [elements])

  /***** GESTION DU POPUP AU CLICK SUR L'UNE DES ICONES DE LA NAVBAR (WISHLIST/CARD) *****/

  // const handleIconClick = (e) =>  {
  // useEffect(() => {
  //     const popupUserArticles = elements.current['popup-user-articles'];

  //     const wishlistIcon = elements.current['wishlist-icon']
  //     const cardIcon = elements.current['card-icon']

  //     const wishlistTab = elements.current['wishlist-tab']
  //     const cardTab = elements.current['card-tab']

  //     const popupWishlistBody =  elements.current['popup-body-wishlist']
  //     const popupCardBody =  elements.current['popup-body-card']

  //     wishlistIcon.addEventListener('click', () => {
  //         if(window.innerWidth > 720) {
  //             popupUserArticles.classList.contains('popup-fade-effect') && popupUserArticles.classList.remove('popup-fade-effect')

  //             if(!popupUserArticles.classList.contains('popup-active') || popupUserArticles.classList.contains('popup-active') && wishlistTab.classList.contains('popup-active')) {
  //                 popupUserArticles.classList.isPopupOpen("popup-active")
  //             }

  //             cardTab.classList.contains("popup-active") && cardTab.classList.remove("popup-active")
  //             !wishlistTab.classList.contains("popup-active") && wishlistTab.classList.add("popup-active")
  //             popupCardBody.classList.contains("body-active") && popupCardBody.classList.remove("body-active")
  //             !popupWishlistBody.classList.contains("body-active") && popupWishlistBody.classList.add("body-active")
  //         }
  //     })
  //     cardIcon.addEventListener('click', () => {
  //         if(window.innerWidth > 720) {
  //             popupUserArticles.classList.contains('popup-fade-effect') && popupUserArticles.classList.remove('popup-fade-effect')

  //             if(!popupUserArticles.classList.contains("popup-active") || popupUserArticles.classList.contains("popup-active") && cardTab.classList.contains("popup-active")) {
  //                 popupUserArticles.classList.isPopupOpen('popup-active')
  //             }

  //             wishlistTab.classList.contains("popup-active") && wishlistTab.classList.remove("popup-active")
  //             !cardTab.classList.contains("popup-active") && cardTab.classList.add("popup-active")
  //             popupWishlistBody.classList.contains("body-active") && popupWishlistBody.classList.remove("body-active")
  //             !popupCardBody.classList.contains("body-active") && popupCardBody.classList.add("body-active")
  //         }
  //     })

  //     return () => {
  //         cardIcon.removeEventListener('click')
  //         wishlistIcon.removeEventListener('click')
  //     }
  // }, [elements])

  return (
    <>
      <nav>
        <main className="navbar">
          <div className="navbar_logo">
            <div className="div-logo">
              <a href="#">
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
            </div>
          </div>

          <div className="navbar_right-block">
            <div
              ref={setRef("wishlist-icon")}
              className="navbar_wishlist-icon trigger-popup"
              onClick={(e) => handleNavbarIconClick("wishlist", e)}
            >
              <img
                className="trigger-popup"
                src={heartIcon}
                alt="wishlist-icon"
              />
              <div
                ref={setRef("wishlist-icon-count")}
                className="wishlist-sum trigger-popup"
              >
                0
              </div>
            </div>
            <div
              ref={setRef("card-icon")}
              className="navbar_card-icon trigger-popup"
              onClick={(e) => handleNavbarIconClick("card", e)}
            >
              <img className="trigger-popup" src={cardIcon} alt="card-icon" />
              <div
                ref={setRef("card-icon-count")}
                className="card-sum trigger-popup"
              >
                0
              </div>
            </div>
          </div>
        </main>
        <PopupUserArticles />
      </nav>

      {/* {elementsToExport.current && <PopupUserArticles navbarElements={elementsToExport}/>} */}
    </>
  );
}

export default Navbar;
