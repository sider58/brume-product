import '../styles/Footer.css'
import iconInsta from '../assets/icones/instagram64px.png'

function Footer() {
    return (
        <footer>
            <div className="footer-all">
                <a href="#" className="footer-img-insta1">
                    <img className="footer-img-insta" src={iconInsta} alt="footer-instagram-link" />
                </a>

                <div className="footer-texte">
                    <div className="footer-split footer-split1">
                        <div className="t-c_click">
                            <p>Termes et Conditions</p>
                        </div>
                        <div className="l-r_click">
                            <p>Livraisons et Retours</p>
                        </div>
                    </div>

                    <div className="footer-split footer-split2">
                        <div className="newsletter_click">
                            <p>Newsletter</p>
                        </div>
                        <div className="contact_click">
                            <p>Contact</p>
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
    );
}

export default Footer