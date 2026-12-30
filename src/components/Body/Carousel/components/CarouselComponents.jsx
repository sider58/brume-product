import clsx from "clsx";
import { FallbackImage } from "../../../../shared/components/FallbackImage";

// Composant affichant une image du carousel
export const CarouselImage = ({ className, imgKey, src, onClick, onLoad, onError }) => (
  <div className={className}>
    <FallbackImage
      src={src}
      data-key={imgKey}
      onLoad={onLoad}
      onError={onError}
      onClick={onClick}
      alt="img-carousel"
    />
  </div>
);

// Composant qui crée les slides du carousel, chaque slide contenant plusieurs images
// classNames : { slide, image } (classes propres à chaque carousel, regroupées car elles vont ensemble)
// onImgClick : reçoit l'image cliquée, onImgLoad : appelée au chargement de chaque image
// currentImgId : clé de l'image affichée au centre du modal (mise en évidence)
export const CreateSlide = ({
  slidesData,
  classNames,
  onImgClick,
  onImgLoad,
  onImgError,
  currentImgId = null
}) => {
  return (
    <>
      {/* Pour chaque sous-tableau de slidesData une slide */}
      {slidesData?.container.length > 0 && slidesData?.container.map((slide, slideIndex) => (
        <div 
          key={"carousel-slide-" + slideIndex}
          className={classNames.slide + ` ${classNames.slide}-n` + (slideIndex + 1)}
          // Nombre d'images par slide : sert au calcul CSS de la largeur (et donc de la hauteur) de chaque image
          style={{ "--per-slide": slidesData.number }}
        >
          {/* On vient manipuler les images issue d'un slide */}
          {slide.map((img, imgId) => {

            // Calcul de l'indice global de l'image dans le tableau complet (pour la clé unique)
            const globalIndex = (slideIndex * slidesData?.number + imgId);
            console.log(img, Object.keys(img))

            // Détermine les classes CSS conditionnelles (image actuelle, slide incomplète)
            const divCarouselImgStyles = clsx(`${classNames.image} ${"img-carousel-" + (globalIndex + 1)}`, {
              "current-art-modal-carousel": Object.keys(img)[0] === currentImgId,
              "slide-not-full": slide.length < slidesData?.number
            });

            {/* On vient return chaque image à l'intérieur de sa slide propre */}
            return (
              <CarouselImage
                key={"carousel-img-" + (globalIndex + 1)}
                className={divCarouselImgStyles}
                src={Object.values(img)[0]}
                imgKey={Object.keys(img)[0]}
                onClick={(e) => onImgClick(e.target)}
                onLoad={onImgLoad}
                onError={onImgError}
              />
            );
          })}
        </div>
      ))}
    </>
  );
}

// Affiche l'image en grand au centre du modal carousel
export const FullImg = ({ count, modalImages }) => {
  // Sécurise l'accès au tableau : count peut être null/undefined le temps que les états se mettent à jour
  if (count === null || count === undefined || !modalImages?.[count]) return null;
  const currentImg = modalImages[count];
  const currentSrc = Object.values(currentImg)[0];
  const currentKey = Object.keys(currentImg)[0];

  return (
    <FallbackImage
      className={`modal-img-current modal-img-n${count + 1}`}
      src={currentSrc}
      data-key={currentKey}
      alt={`modal-img-current modal-img-n${count + 1}`}
    />
  );
};
