import { forwardRef } from 'react';
import { handleImageShape } from "../../../../shared/tools";
import clsx from "clsx";
import useImages from '@components/Body/useImages';

// const CarouselImg = ({images, attr}) => {
//   imag.map((img, index) => (
//     <img {...attr} src={img} data-key={`carousel-img-${index + 1}`} alt={`carousel-img-${index + 1}`} />
//   ))
// }

// Composant affichant une image du carousel avec ref
export const CarouselImage = forwardRef(
  ({ divClassName, attr, loadImages = () => {}, clickFunctions = () => {}}, ref) => (
    <div ref={ref} className={divClassName}>
      <img
        {...attr}
        onLoad={(e) => {
          // Prend en compte le chargement de l'image
          loadImages();
          // Applique une modification des dimensions de l'image (hors modal)
          divClassName == "main-carousel_div-image" ? handleImageShape(e) : "";
        }}
        onClick={clickFunctions}
        alt="img-carousel"
      />
    </div>
  )
); 

// Composant qui crée les slides du carousel, chaque slide contenant plusieurs images
export const CreateSlide = ({
  slidesData,
  className,
  divImgClassName,
  reference,
  setImgClicked = null, 
  loadImages = () => {},
  currentImgId = null
}) => {
  return (
    <>
      {/* Pour chaque sous-tableau de slidesData une slide */}
      {slidesData?.container.length > 0 && slidesData?.container.map((slide, slideIndex) => (
        <div 
          key={"carousel-slide-" + slideIndex}
          className={className + ` ${className}-n` + (slideIndex + 1)}
        >
          
          {/* On vient manipuler les images issue d'un slide */}
          {slide.map((img, imgId) => {

            // Calcul de l'indice global de l'image dans le tableau complet (pour la clé unique)
            const globalIndex = (slideIndex * slidesData?.number + imgId);

            // Détermine les classes CSS conditionnelles (image actuelle, slide incomplète)
            const divCarouselImgStyles = clsx(`${divImgClassName} ${"img-carousel-" + (globalIndex + 1)}`, {
              "current-art-modal-carousel": Object.keys(img)[0] === currentImgId,
              "slide-not-full": slide.length < slidesData?.number
            });

            // console.log(currentImgId)

            // ???
            const imgStyleWidth = {maxWidth: 
              divImgClassName === "main-carousel_div-image" && window.innerWidth > 980 
              ? `${100 / slide.length}vw` : ""
            };

            {/* On vient return chaque image à l'intérieur de sa slide propre */}
            return (
              <CarouselImage
                key={"carousel-img-" + (globalIndex + 1)}
                ref={
                  reference
                    ? (e) => (reference[divImgClassName + (globalIndex + 1)] = e)
                    : undefined
                }
                divClassName={divCarouselImgStyles}
                attr={{src: Object.values(img)[0], style: imgStyleWidth, 'data-key': Object.keys(img)[0]}}
                clickFunctions={(e) => {
                  setImgClicked(e.target);
                }}
                loadImages={loadImages}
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
    <img
      className={`modal-img-current modal-img-n${count + 1}`}
      src={currentSrc}
      data-key={currentKey}
      alt={`modal-img-current modal-img-n${count + 1}`}
    />
  );
};
