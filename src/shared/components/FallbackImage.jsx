import { useState } from "react";
import clsx from "clsx";
import imgNotFound from "@assets/icones/bforbrume.svg";

// Met en place une image par défaut en cas d'erreur de chargement navigateur
export const FallbackImage = ({ className, onError, src, ...props }) => {
  const [hasError, setHasError] = useState(false);

  const handleError = (event) => {
    if(hasError) return;
    setHasError(true);
    onError?.(event);
  };

  return (
    <img
      {...props}
      className={clsx(className, hasError && "img-not-found")}
      src={hasError ? imgNotFound : src}
      onError={handleError}
    />
  );
};
