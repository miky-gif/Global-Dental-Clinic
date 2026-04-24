import { useState } from 'react'
import { FiPhone, FiMail, FiMapPin, FiClock, FiRefreshCw, FiCheckCircle } from 'react-icons/fi'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function ContactPage() {
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            await addDoc(collection(db, 'messages'), {
                ...formData,
                source: 'Page Contact',
                status: 'unread',
                createdAt: serverTimestamp()
            })

            toast.success('Message envoyé avec succès ! Nous vous répondrons bientôt.')
            setFormData({
                name: '',
                email: '',
                phone: '',
                message: ''
            })
        } catch (error) {
            console.error('Error sending message:', error)
            toast.error('Une erreur est survenue lors de l\'envoi. Veuillez réessayer.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="contact-page-modern">
            <ToastContainer />
            {/* Hero Section */}
            <div className="page-hero-premium" style={{backgroundImage: 'url(/images/contact/cabinet-office.jpg)'}} data-aos="fade-in">
                <div className="hero-overlay"></div>
                <div className="container hero-inner">
                    <span className="hero-badge">Contactez-nous</span>
                    <h1 className="hero-heading">Nous sommes à votre écoute pour vous accompagner dans vos soins</h1>
                </div>
            </div>

            {/* Contact Info & Hours Section */}
            <section className="contact-strip-premium">
                <div className="container">
                    <div className="contact-strip-grid">
                        <div className="contact-info-panel" data-aos="fade-right">
                            <h2>Informations de Contact</h2>
                            <p className="lead-text">
                                Au Global Dental Clinic, votre santé bucco-dentaire est étudiée avec rigueur et bienveillance. Contactez-nous pour planifier votre visite.
                            </p>
                            
                            <div className="contact-detail-cards">
                                <div className="detail-card">
                                    <div className="detail-card-icon"><FiMapPin /></div>
                                    <div className="detail-card-body">
                                        <h4>Adresse</h4>
                                        <p>Douala, Cameroun</p>
                                    </div>
                                </div>
                                <div className="detail-card">
                                    <div className="detail-card-icon"><FiPhone /></div>
                                    <div className="detail-card-body">
                                        <h4>Téléphone</h4>
                                        <a href="tel:+237233444568">+237 233 444 568</a>
                                    </div>
                                </div>
                                <div className="detail-card">
                                    <div className="detail-card-icon"><FiMail /></div>
                                    <div className="detail-card-body">
                                        <h4>Email</h4>
                                        <a href="mailto:GlobalDentalClinic@yahoo.com">GlobalDentalClinic@yahoo.com</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="hours-side" data-aos="fade-left">
                            <div className="hours-card-premium">
                                <h3><FiClock /> Amplitude Horaire</h3>
                                <div className="hours-row">
                                    <FiCheckCircle />
                                    <span>Lundi au Dimanche</span>
                                </div>
                                <div className="hours-row">
                                    <FiCheckCircle />
                                    <span>24h/24 et 7j/7</span>
                                </div>
                                <div className="hours-row">
                                    <FiCheckCircle />
                                    <span>Jours fériés inclus</span>
                                </div>
                                
                                <div className="urgency-strip">
                                    <strong>Ligne d'Urgence</strong>
                                    <span>+237 691 63 58 93</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Form Split Section */}
            <section className="contact-form-premium">
                <div className="container">
                    <div className="form-premium-grid">
                        <div className="form-image-side" style={{backgroundImage: 'url(/images/about/smile-accueil.jpg)'}} data-aos="fade-right">
                        </div>
                        <div className="form-content-side" data-aos="fade-left">
                            <span className="form-badge">Formulaire direct</span>
                            <h2>Envoyez-nous un message</h2>
                            <form className="premium-form" onSubmit={handleSubmit}>
                                <div className="field-group">
                                    <label>Nom complet</label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Ex: Jean Dupont"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-row">
                                    <div className="field-group">
                                        <label>Adresse Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="votre@email.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="field-group">
                                        <label>Téléphone</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="..."
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="field-group">
                                    <label>Votre message</label>
                                    <textarea
                                        name="message"
                                        placeholder="Comment pouvons-nous vous aider ?"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn-submit-premium" disabled={loading}>
                                    {loading ? <><FiRefreshCw className="spin-anim" /> Envoi...</> : 'Envoyer la demande'}
                                </button>
                                <p className="form-disclaimer-premium">Notre équipe s'engage à vous répondre dans les plus brefs délais.</p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="map-section-premium" data-aos="zoom-in">
                <a
                    href="https://maps.app.goo.gl/uX7Ww5o7Jv7x8_b86"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="map-link-premium"
                >
                    <img
                        src="/images/localisation.png"
                        alt="Localisation Global Dental Clinic à Douala"
                    />
                    <div className="map-overlay-premium">
                        <span><FiMapPin /> Itinéraire vers la clinique</span>
                    </div>
                </a>
            </section>
        </div>
    )
}

export default ContactPage
