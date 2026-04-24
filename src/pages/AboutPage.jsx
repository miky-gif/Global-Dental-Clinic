import Team from '../components/Team'
import Testimonials from '../components/Testimonials'
import { FiCheckCircle, FiShield, FiHeart, FiAward, FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

function AboutPage() {
    return (
        <div className="about-page-premium">
            {/* Cinematic Hero half-height */}
            <section className="about-hero-premium">
                <div className="about-hero-overlay"></div>
                <div className="container about-hero-content" data-aos="fade-up">
                    <span className="about-hero-badge">Notre Clinique</span>
                    <h1 className="about-hero-title">Une Vision Moderne<br/>De La Médecine Dentaire</h1>
                </div>
            </section>

            {/* Editorial "Qui sommes-nous" Section */}
            <section className="about-editorial-premium">
                <div className="container">
                    <div className="editorial-grid">
                        <div className="editorial-text-panel" data-aos="fade-right">
                            <h2 className="editorial-title">Fondée sur l'Exigence et la Bienveillance</h2>
                            <p className="editorial-lead">
                                Depuis 2015, Global Dental Clinic vous accompagne dans vos soins bucco-dentaires. Nous concevons la médecine dentaire comme une démarche attentive et humaine.
                            </p>
                            <p className="editorial-p">
                                Dotée d'une infrastructure adaptée incluant un laboratoire de prothèse, de l'imagerie CBCT-3D et de cinq blocs opératoires, notre clinique s'efforce de fournir une grande précision pour tous types de soins.
                            </p>
                            <div className="editorial-quote">
                                <blockquote>
                                    "Anticiper, prévenir, soulager et préserver. Nous redonnons le sourire avec justesse et naturel pour que chacun reparte confiant et pleinement satisfait."
                                </blockquote>
                                <cite>— Dr Boutchouang & L'équipe Médicale</cite>
                            </div>
                        </div>
                        <div className="editorial-image-panel" data-aos="fade-left">
                            <div className="editorial-image-wrapper">
                                <img src="/images/about/directeur-cabinet.jpg" alt="Directeur du cabinet" />
                            </div>
                            <div className="editorial-stats-box">
                                <div className="stat-item">
                                    <span className="stat-number">24/7</span>
                                    <span className="stat-label">Continuité des Soins</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">10+</span>
                                    <span className="stat-label">Années d'Expérience</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* "Pourquoi nous choisir" using modern flat cards */}
            <section className="about-features-premium">
                <div className="container">
                    <div className="features-header center-align" data-aos="fade-up">
                        <span className="section-badge">L'Expérience GDC</span>
                        <h2 className="section-title">Pourquoi Confier Votre Sourire à Nos Experts ?</h2>
                    </div>
                    <div className="features-grid-premium">
                        <div className="feature-card-modern" data-aos="fade-up" data-aos-delay="0">
                            <div className="feature-icon-box"><FiShield /></div>
                            <h3>Sécurité Absolue</h3>
                            <p>Une salle de stérilisation aux normes strictes garantissant une prévention rigoureuse de toute contamination croisée.</p>
                        </div>
                        <div className="feature-card-modern" data-aos="fade-up" data-aos-delay="100">
                            <div className="feature-icon-box"><FiAward /></div>
                            <h3>Équipements Modernes</h3>
                            <p>Des équipements de qualité pour un diagnostic et des traitements précis.</p>
                        </div>
                        <div className="feature-card-modern" data-aos="fade-up" data-aos-delay="200">
                            <div className="feature-icon-box"><FiHeart /></div>
                            <h3>Approche Humaine</h3>
                            <p>Chaque patient est unique. Un accueil attentif et une écoute sincère définissent l'expérience Global Dental Clinic.</p>
                        </div>
                        <div className="feature-card-modern" data-aos="fade-up" data-aos-delay="300">
                            <div className="feature-icon-box"><FiCheckCircle /></div>
                            <h3>Continuité Garantie</h3>
                            <p>Six praticiens disponibles partout et soutenus par une équipe d'assistantes engagées pour ne jamais vous laisser souffrir.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Component */}
            <Team />

            {/* Visit / Split CTA */}
            <section className="clinical-split-cta">
                <div className="split-cta-image" style={{backgroundImage: 'url(/images/about/accueil-cabinet.jpg)'}}></div>
                <div className="split-cta-content">
                    <div className="split-cta-inner" data-aos="fade-left">
                        <span className="split-badge">Passez à l'action</span>
                        <h2>Prêt à prendre soin de votre sourire ?</h2>
                        <p>Ne tardez plus pour prendre soin de votre santé bucco-dentaire. Contactez-nous dès aujourd'hui et bénéficiez de notre expertise professionnelle dans un environnement apaisant.</p>
                        <div className="split-actions">
                            <Link to="/appointment" className="btn-primary-solid">
                                Prendre Rendez-vous <FiArrowRight />
                            </Link>
                            <Link to="/galerie" className="btn-primary-outline">
                                Visiter la Clinique
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <Testimonials />
        </div>
    )
}

export default AboutPage
