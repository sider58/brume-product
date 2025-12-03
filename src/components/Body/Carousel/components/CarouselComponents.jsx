import { forwardRef } from 'react';
import { handleImageLoad } from "../../../../shared/tools";
import clsx from "clsx";

// Composant affichant une image du carousel avec ref
export const CarouselImage = forwardRef(
  ({ divClassName, src, loadImages = () => {}, clickFunctions = () => {} }, ref) => (
    <div ref={ref} className={divClassName}>
      <img
        src={src}
        onLoad={(e) => {
          loadImages();
          // Applique la gestion de chargement personnalisée pour les images du carousel principal
          divClassName == "main-carousel_div-image" ? handleImageLoad(e) : "";
        }}
        onClick={clickFunctions}
        alt="img-carousel"
      />
    </div>
  )
); 

// Composant qui crée les slides du carousel, chaque slide contenant plusieurs images
export const CreateSlide = (
    {
        slidesContainer,
        number,
        className,
        divImgClassName,
        reference,
        setImgClicked = null, 
        loadImages = () => {},
        currentImgSrc = null
    }) => (
    <>
        {/* Pour chaque sous-tableau (slide), crée un conteneur de slide */}
        {slidesContainer.length > 0 &&

            slidesContainer.map((slide, slideIndex) => (
            <div 
                key={"carousel-slide-" + slideIndex}
                className={className + ` ${className}-n` + (slideIndex + 1)}
            >
                {/* Place chaque image à l'intérieur de la slide */}
                {slide.map((img, imgId) => {
                    // Calcul de l'indice global de l'image dans le tableau complet (pour la clé unique)
                    const globalIndex = (slideIndex * number + imgId);

                // Détermine les classes CSS conditionnelles (image actuelle, slide incomplète)
                const divCarouselImgStyles = clsx(divImgClassName, {
                "art-main-modal-carousel-div-img": img === currentImgSrc,
                "slide-not-full": number === slide.length,
                });

            return (
              <CarouselImage
                key={"carousel-img-" + (globalIndex + 1)}
                ref={
                  reference
                    ? (e) => (reference[divImgClassName + (globalIndex + 1)] = e)
                    : undefined
                }
                divClassName={divCarouselImgStyles}
                clickFunctions={(e) => {
                  setImgClicked(e.target);
                }}
                src={img}
                loadImages={loadImages}
              />
            );
          })}
        </div>
      ))}
  </>
);

// Affiche l'image en grand au centre du modal carousel
export const FullImg = ({ fullImgId, modalImages }) => (
  <img
    className={`modal-img-current modal-img-n${fullImgId + 1}`}
    src={modalImages[fullImgId]}
    alt={`modal-img-current modal-img-n${fullImgId + 1}`}
  />
);
