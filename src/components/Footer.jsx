import '../styles/Footer.css'
import { useState } from 'react';
import iconInsta from '../assets/icones/instagram64px.png'
import TermsAndConditions from './Footer/TermsAndConditions'
import LivraisonsEtRetours from './Footer/LivraisonsEtRetours'
import Newsletter from './Footer/Newsletter'
import Contact from './Footer/Contact'
import { createPortal } from 'react-dom';

function Footer() {

    const [footerModal, setFooterModal] = useState(false)
    const [showFooterModal, setShowFooterModal] = useState(false)

    const handleClick = (e) => {
        // Identification du modal à return
        e.target.innerHTML === "Termes et Conditions" && setFooterModal("TC")
        e.target.innerHTML === "Livraisons et Retours" && setFooterModal("LR")
        e.target.innerHTML === "Newsletter" && setFooterModal("Newsletter")
        e.target.innerHTML === "Contact" && setFooterModal("Contact")

        // Modal peut s'afficher
        setShowFooterModal(true)

        // Retrait de la barre de scroll
        document.body.classList.add("oY")
    }

    !showFooterModal && document.body.classList.contains("oY") && document.body.classList.remove("oY") 

    return (
        <>
        <footer>
            <div className="footer-all">
                <a href="#" className="footer-img-insta1">
                    <img className="footer-img-insta" src={iconInsta} alt="footer-instagram-link" />
                </a>

                <div className="footer-texte">
                    <div className="footer-split footer-split1">
                        <div>
                            <p onClick={e => handleClick(e)}>Termes et Conditions</p>
                        </div>
                        <div>
                            <p onClick={e => handleClick(e)}>Livraisons et Retours</p>
                        </div>
                    </div>

                    <div className="footer-split footer-split2">
                        <div>
                            <p onClick={e => handleClick(e)}>Newsletter</p>
                        </div>
                        <div>
                            <p onClick={e => handleClick(e)}>Contact</p>
                        </div>
                    </div>
                </div>

                <div>
                    <a className="footer-img-insta2" href="#">
                        <img className="footer-img-insta" src="/icones/instagram64px.png" alt="footer-instagram-link" />
                    </a>
                    <p className="footer-copyright">© 2021, Brume Organization, all rights reserved</p>
                </div>
            </div>
        </footer>


        {/* AFFICHAGE DU MODAL VIA CREATEPORTAL SELON CONDITIONS */}

        {footerModal === "TC" && showFooterModal && createPortal(<TermsAndConditions closeModal={() => setShowFooterModal(false)}/>, document.querySelector('.container-modal'))}
        {footerModal === "LR" && showFooterModal && createPortal(<LivraisonsEtRetours closeModal={() => setShowFooterModal(false)}/>, document.querySelector('.container-modal'))}
        {footerModal === "Newsletter" && showFooterModal && createPortal(<Newsletter closeModal={() => setShowFooterModal(false)}/>, document.querySelector('.container-modal'))}
        {footerModal === "Contact" && showFooterModal && createPortal(<Contact closeModal={() => setShowFooterModal(false)}/>, document.querySelector('.container-modal'))}
        </>
    );
}

export default Footer