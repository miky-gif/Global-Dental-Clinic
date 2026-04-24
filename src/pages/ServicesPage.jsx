import CTA from '../components/CTA'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const servicesData = [
    {
        id: "consultation",
        title: "Consultation & Diagnostic",
        description: "Une étape cruciale pour identifier vos besoins. Nous réalisons un examen complet, des radiographies numériques si nécessaire, et élaborons un plan de traitement personnalisé adapté à votre situation unique.",
        image: "/images/services/consultation-diagnostic.jpg"
    },
    {
        id: "implantologie",
        title: "Implantologie",
        description: "Retrouvez le confort et l'esthétique d'une dentition complète. Nous utilisons des implants adaptés pour remplacer les dents manquantes de manière naturelle.",
        image: "/images/services/implantologie.jpg"
    },
    {
        id: "blanchiment",
        title: "Esthétique bucco-dentaire",
        description: "Harmoniser, restaurer, embellir : facettes céramique, couronnes et soins esthétiques pour un sourire naturel et lumineux, dans le respect de votre visage.",
        image: "/images/services/blanchiment-dentaire.jpg"
    },
    {
        id: "prothese",
        title: "Soins & Prothèses Dentaires",
        description: "Des soins attentifs pour restaurer la fonction et l'esthétique. Qu'il s'agisse de couronnes, de ponts ou de prothèses amovibles, nous concevons des solutions sur mesure.",
        image: "/images/services/prothese-dentaire.jpg"
    },
    {
        id: "orthodontie",
        title: "Orthodontie",
        description: "Alignez vos dents en toute discrétion. Pour enfants et adultes, nous proposons des solutions modernes comme les bagues céramiques ou les aligneurs transparents pour un sourire harmonieux.",
        image: "/images/services/orthodontie.jpg"
    },
    {
        id: "pedodontie",
        title: "Pédodontie",
        description: "Des soins adaptés aux plus jeunes dans un environnement rassurant. Nous mettons tout en œuvre pour que la visite chez le dentiste soit une expérience positive pour vos enfants.",
        image: "/images/services/pedodontie.jpg"
    },
    {
        id: "chirurgie",
        title: "Chirurgie Traumatologique & Maxillo-faciale",
        description: "Soin chirurgical pour les cas complexes. Extractions de dents de sagesse, greffes osseuses et interventions spécialisées réalisées avec précision et sécurité.",
        image: "/images/services/chirurgie-maxillo.jpg"
    },
    {
        id: "endodontie",
        title: "Endodontie",
        description: "Sauvez vos dents naturelles. Spécialisés dans le traitement des canaux radiculaires, nous utilisons des microscopes opératoires pour assurer le succès de vos traitements endodontiques.",
        image: "/images/services/endodontie.jpg"
    },
    {
        id: "radiologie",
        title: "Imagerie Odontostomatologique (CBCT-3D)",
        description: "Outils d'imagerie pour un diagnostic précis. Équipés de Cone Beam (Scanner 3D) et de panoramiques numériques, nous veillons à votre sécurité tout en augmentant la précision.",
        image: "/images/services/radiologie-numerique.jpg"
    },
    {
        id: "restauratrice",
        title: "Odontologie Restauratrice",
        description: "Réparation discrète et esthétique des dents abîmées. Nous utilisons des matériaux composites pour traiter les caries et restaurer l'intégrité de vos dents.",
        image: "/images/services/odontologie-restauratrice.jpg"
    }
];

function ServicesPage() {
    return (
        <div className="services-page-modern">
            {/* Shared Premium Hero */}
            <div className="page-hero-premium" style={{backgroundImage: 'url(/images/services-hero.jpg)'}} data-aos="fade-in">
                <div className="hero-overlay"></div>
                <div className="container hero-inner">
                    <span className="hero-badge">Pôle d'Expertise</span>
                    <h1 className="hero-heading">Des Soins Adaptés à Votre Sourire</h1>
                </div>
            </div>

            {/* Services Editorial Section */}
            <section className="services-editorial-section">
                <div className="container">
                    {servicesData.map((service, index) => (
                        <div
                            key={index}
                            id={service.id}
                            className="service-premium-row"
                        >
                            <div className="service-editorial-image" data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}>
                                <img src={service.image} alt={service.title} />
                            </div>
                            <div className="service-editorial-content" data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}>
                                <h2>{service.title}</h2>
                                <p>{service.description}</p>
                                <Link to="/contact" className="service-action-link">
                                    Prendre rendez-vous <FiArrowRight />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <CTA />
        </div>
    )
}

export default ServicesPage
