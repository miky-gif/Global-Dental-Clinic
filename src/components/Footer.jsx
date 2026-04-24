function Footer() {
    return (
        <footer className="footer-refined">
            <div className="container">
                <div className="footer-top-refined">
                    <div className="footer-brand-refined">
                        <div className="footer-logo-text">Global Dental</div>
                        <p className="footer-desc-refined">
                            Précision, confort et soins avancés pour toute votre famille. Découvrez un nouveau standard en dentisterie moderne.
                        </p>
                        <div className="footer-social-refined">
                            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                            <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                            <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                    
                    <div className="footer-links-group">
                        <div className="footer-column-refined">
                            <h4>Liens Rapides</h4>
                            <ul>
                                <li><a href="/">Accueil</a></li>
                                <li><a href="/about">À Propos</a></li>
                                <li><a href="/services">Nos Services</a></li>
                                <li><a href="/gallery">Galerie</a></li>
                            </ul>
                        </div>
                        
                        <div className="footer-column-refined">
                            <h4>Infos Patients</h4>
                            <ul>
                                <li><a href="/appointment">Prendre Rendez-vous</a></li>
                                <li><a href="#">Assurances</a></li>
                                <li><a href="#">Dossier Patient</a></li>
                                <li><a href="/contact">Contactez-nous</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer-contact-refined">
                        <h4>Contact</h4>
                        <ul className="footer-contact-list">
                            <li>
                                <strong>Adresse :</strong>
                                <span>Douala, Cameroun</span>
                            </li>
                            <li>
                                <strong>Email :</strong>
                                <a href="mailto:GlobalDentalClinic@yahoo.com">GlobalDentalClinic@yahoo.com</a>
                            </li>
                            <li>
                                <strong>Téléphone :</strong>
                                <a href="tel:+237233444568">+237 233 444 568</a>
                            </li>
                            <li>
                                <strong>Horaires :</strong>
                                <span>Lun - Ven : 8h00 - 18h00<br/>Sam : 9h00 - 14h00</span>
                            </li>
                        </ul>
                    </div>
                </div>
                
                <div className="footer-bottom-refined">
                    <p>&copy; {new Date().getFullYear()} Global Dental Clinic. Tous droits réservés.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
