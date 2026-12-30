import { useCallback, useRef, useState } from "react";
import dropdownIcon from "@assets/icones/angle-arrow-down.png";
import { useClickOutside } from "../tools";

// Sélecteur d'option réutilisable dans la page article et le popup wishlist
export const SelectArticle = ({
  selectedOption,
  setSelectedOption,
  options,
  className,
  warningState = null
}) => {
  const [selectToggle, setSelectToggle] = useState(false);
  const selectRef = useRef(null);

  const handleClickOutsideSelect = useCallback((event) => {
    !selectRef.current?.contains(event.target) && setSelectToggle(false);
  }, []);

  useClickOutside(selectToggle, handleClickOutsideSelect);

  return (
    <div
      ref={e => selectRef.current = e}
      className={"select-article " + className}
    >
      <div
        className={"select-article_current" + (warningState?.size ? " ux-warning" : "")}
        onClick={() => setSelectToggle((toggle) => !toggle)}
      >
        <p>{selectedOption}</p>
        <img
          className={
            "select-article_dropdown" + (selectToggle ? " open-dd" : "")
          }
          src={dropdownIcon}
          alt="dropdown-icon"
        />
      </div>

      <div
        className={
          "select-article_options" + (selectToggle ? " show-options" : "")
        }
      >
        {options.map((option, index) => (
          <div
            key={`option-${option + index}`}
            onClick={() => {
              setSelectedOption(option);
              setSelectToggle(false);
              warningState?.setter && warningState.setter(false);
            }}
          >
            {option}
          </div>
        ))}
      </div>
    </div>
  );
};
