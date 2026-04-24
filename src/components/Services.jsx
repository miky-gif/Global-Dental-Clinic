import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Services() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    const services = [
        {
            title: 'Implantologie',
            description: 'Des solutions naturelles pour remplacer les dents manquantes et restaurer votre sourire avec confiance.',
            icon: '/images/services/implant.png',
        },
        {
            title: 'Orthodontie',
            description: 'Gouttières modernes et appareils traditionnels pour corriger l\'alignement dentaire des adultes et des enfants.',
            icon: '/images/services/ortho.png',
        },
        {
            title: 'Dentisterie Esthétique',
            description: 'Facettes, blanchiment dentaire et soins adaptés pour prendre soin de votre sourire.',
            icon: '/images/services/esthetique.png',
        },
        {
            title: 'Dentisterie Générale',
            description: 'Bilans complets, détartrages et soins préventifs pour maintenir une santé bucco-dentaire optimale.',
            icon: '/images/services/general.png',
        },
        {
            title: 'Soins Pédiatriques',
            description: 'Des traitements doux et spécialisés conçus pour garder le sourire et la santé de vos petits.',
            icon: '/images/services/pediatric.png',
        },
        {
            title: 'Chirurgie Dentaire',
            description: 'Procédures chirurgicales expertes incluant l\'extraction des dents de sagesse et la greffe osseuse dans un environnement sûr.',
            icon: '/images/services/surgery.png',
        }
    ];

    return (
        <section id="services" className="services-refined">
            <div className="container">
                <div className="services-header-refined" data-aos="fade-up">
                    <div className="services-header-left">
                        <span className="services-subtitle-refined">Notre Expertise</span>
                        <h2 className="services-title-refined">Des Soins Dentaires Complets</h2>
                        <p className="services-description-refined">
                            Nous offrons une gamme complète de traitements spécialisés pour répondre à tous vos besoins bucco-dentaires sous un même toit.
                        </p>
                    </div>
                </div>

                <div className="services-grid-refined">
                    {services.map((service, index) => (
                        <div 
                            className="service-card-refined" 
                            key={index}
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            <div className="service-image-refined">
                                <img src={service.icon} alt={service.title} />
                            </div>
                            <h3 className="service-card-title-refined">{service.title}</h3>
                            <p className="service-card-text-refined">{service.description}</p>
                            <a href={`/services#${service.title.toLowerCase().replace(' ', '-')}`} className="service-card-link">
                                En Savoir Plus →
                            </a>
                        </div>
                    ))}
                </div>

                <div className="services-footer-refined" data-aos="fade-up">
                    <a href="/services" className="btn-services">Voir Tous Nos Services</a>
                </div>
            </div>
        </section>
    );
}

export default Services;
