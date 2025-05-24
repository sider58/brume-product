import { useContext, createContext } from "react";

const popupToggleContext = createContext(false);

export default function PopupToogleProvider({children}) {
    const [popupToggle, setPopupToggle] = useState(false)

    return (
        <PopupToogleContext.Provider value={popupToggle}>
            {children}
        </PopupToogleContext.Provider>
    )
}

export default const usePopupToggleContext = () => useContext(popupToggleContext)
