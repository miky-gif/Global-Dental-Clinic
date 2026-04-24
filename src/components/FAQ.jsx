import { useState } from 'react'
import { FiPlus, FiPhone, FiMail } from 'react-icons/fi'

function FAQ() {
    const [activeIndex, setActiveIndex] = useState(null)

    const faqs = [
        {
            question: 'Quels services spécialisés proposez-vous à la Global Dental Clinic ?',
            answer: 'Nous offrons une gamme complète de soins incluant l\'Implantologie, la Dentisterie Esthétique (facettes, blanchiment), l\'Orthodontie (gouttières transparentes), les Soins Pédiatriques, la Chirurgie Maxillo-Faciale, l\'Endodontie et la Radiologie Dentaire 3D.'
        },
        {
            question: 'Comment puis-je prendre rendez-vous ?',
            answer: 'Vous pouvez réserver via notre formulaire en ligne, en appelant notre ligne dédiée aux patients, ou en nous envoyant un e-mail. Notre équipe de planification confirmera votre créneau immédiatement.'
        },
        {
            question: 'Acceptez-vous les urgences dentaires ?',
            answer: 'Oui, nous assurons des soins dentaires d\'urgence 24h/24 et 7j/7. Si vous ressentez une douleur aiguë ou avez subi un traumatisme dentaire, veuillez contacter notre ligne d\'urgence immédiatement.'
        },
        {
            question: 'Quels sont les modes de paiement et options d\'assurance disponibles ?',
            answer: 'Nous acceptons toutes les cartes de crédit principales, les virements bancaires et sommes affiliés à la plupart des principaux fournisseurs d\'assurance dentaire. Nous proposons également des plans de financement flexibles pour les interventions esthétiques ou chirurgicales importantes.'
        }
    ]

    const toggleFaq = (index) => {
        setActiveIndex(activeIndex === index ? null : index)
    }

    return (
        <section className="faq-premium" id="faq">
            <div className="container">
                <div className="faq-wrapper-premium">
                    <div className="faq-content-left" data-aos="fade-right">
                        <span className="faq-badge-premium">FAQ</span>
                        <h2 className="faq-title-premium">Questions Fréquemment Posées</h2>
                        <p className="faq-desc-premium">
                            Trouvez des réponses claires et détaillées à vos questions sur nos procédures, nos politiques et nos pratiques.
                        </p>
                        <div className="faq-contact-box">
                            <div className="contact-row">
                                <div className="icon-box"><FiPhone /></div>
                                <div>
                                    <strong>Téléphone</strong>
                                    <span>+1 (234) 567-890</span>
                                </div>
                            </div>
                            <div className="contact-row">
                                <div className="icon-box"><FiMail /></div>
                                <div>
                                    <strong>Email</strong>
                                    <span>contact@globaldentalclinic.com</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="faq-accordion-premium" data-aos="fade-left">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className={`faq-row-premium ${activeIndex === index ? 'active' : ''}`}
                            >
                                <button
                                    className="faq-question-btn"
                                    onClick={() => toggleFaq(index)}
                                >
                                    {faq.question}
                                    <span className="faq-cross"><FiPlus /></span>
                                </button>
                                <div className="faq-answer-panel">
                                    <p>{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FAQ
