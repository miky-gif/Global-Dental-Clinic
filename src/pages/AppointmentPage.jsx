import { useState } from 'react'
import { FiCalendar, FiClock, FiUser, FiPhone, FiMail, FiCheckCircle, FiRefreshCw, FiInfo } from 'react-icons/fi'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import emailjs from '@emailjs/browser'

function AppointmentPage() {
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        service: '',
        date: '',
        time: '',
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
            await addDoc(collection(db, 'appointments'), {
                name: formData.name,
                phone: formData.phone,
                email: formData.email,
                service: formData.service,
                date: formData.date,
                time: formData.time,
                message: formData.message,
                status: 'pending',
                source: 'website',
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            })

            const emailParams = {
                name: formData.name,
                phone: formData.phone,
                email: formData.email,
                service: formData.service,
                date: formData.date,
                time: formData.time,
                message: formData.message || "Aucun message"
            }

            try {
                await emailjs.send(
                    import.meta.env.VITE_EMAILJS_SERVICE_ID,
                    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                    emailParams,
                    import.meta.env.VITE_EMAILJS_PUBLIC_KEY
                )
            } catch (emailError) {
                console.error('Erreur lors de l\'envoi de l\'email:', emailError)
            }

            toast.success('Demande de rendez-vous envoyée avec succès!')
            window.scrollTo(0, 0)
            setSubmitted(true)
            setFormData({
                name: '',
                phone: '',
                email: '',
                service: '',
                date: '',
                time: '',
                message: ''
            })
        } catch (error) {
            console.error('Error submitting appointment:', error)
            toast.error('Erreur lors de l\'envoi. Veuillez réessayer.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="appointment-page-modern">
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            {/* Shared Premium Hero */}
            <div className="page-hero-premium" style={{backgroundImage: 'url(/images/about/accueil-cabinet.jpg)'}} data-aos="fade-in">
                <div className="hero-overlay"></div>
                <div className="container hero-inner">
                    <span className="hero-badge">Réservation</span>
                    <h1 className="hero-heading">{submitted ? "Confirmation Validée" : "Planifiez votre consultation expert en ligne"}</h1>
                </div>
            </div>

            {/* Content Section */}
            <section className="appointment-section-premium">
                <div className="container">
                    {submitted ? (
                        <div className="success-card-premium" data-aos="zoom-in">
                            <div className="success-icon-ring">
                                <FiCheckCircle />
                            </div>
                            <h2>Votre demande est enregistrée</h2>
                            <p>Nous vous remercions pour votre confiance. L'un de nos praticiens ou assistantes vous contactera sous peu pour valider l'horaire définitif de votre séance.</p>
                            <button onClick={() => setSubmitted(false)} className="btn-success-again">
                                <FiRefreshCw /> Soumettre une autre demande
                            </button>
                        </div>
                    ) : (
                        <div className="appointment-form-card" data-aos="fade-up">
                            <div className="appointment-form-header">
                                <span className="form-header-badge">Dossier Patient</span>
                                <h2>Préparons votre visite</h2>
                                <p>Ces informations permettent à notre équipe médicale de vous attribuer le spécialiste adéquat.</p>
                            </div>

                            <div className="appointment-form-body">
                                <form onSubmit={handleSubmit} className="premium-form">
                                    <div className="form-grid">
                                        <div className="field-group">
                                            <label><FiUser /> Nom complet</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Saisissez votre nom"
                                                required
                                            />
                                        </div>
                                        <div className="field-group">
                                            <label><FiPhone /> Numéro de contact</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="Ex: +237 6XX XXX XXX"
                                                required
                                            />
                                        </div>
                                        <div className="field-group">
                                            <label><FiMail /> Courriel</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="votre@email.com"
                                                required
                                            />
                                        </div>
                                        <div className="field-group">
                                            <label><FiInfo /> Type d'intervention</label>
                                            <select
                                                name="service"
                                                value={formData.service}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Sélectionnez un domaine</option>
                                                <option value="consultation">Consultation & Diagnostic</option>
                                                <option value="detartrage">Détartrage & Nettoyage</option>
                                                <option value="implant">Implantologie</option>
                                                <option value="ortho">Orthodontie</option>
                                                <option value="blanchiment">Dentisterie Esthétique</option>
                                                <option value="urgence">Urgence Chirurgicale</option>
                                            </select>
                                        </div>
                                        <div className="field-group">
                                            <label><FiCalendar /> Date d'intervention</label>
                                            <input
                                                type="date"
                                                name="date"
                                                value={formData.date}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="field-group">
                                            <label><FiClock /> Créneau horaire</label>
                                            <input
                                                type="time"
                                                name="time"
                                                value={formData.time}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="field-group field-group-full">
                                            <label>Renseignements Cliniques (Optionnel)</label>
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder="Précisez vos symptômes ou vos attentes spécifiques vis-à-vis de cette consultation..."
                                                rows="4"
                                            ></textarea>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn-submit-premium"
                                        disabled={loading}
                                    >
                                        {loading ? <><FiRefreshCw className="spin-anim" /> Traitement en cours...</> : 'Valider la demande de rendez-vous'}
                                    </button>
                                    <p className="form-disclaimer-premium">Ce portail est sécurisé. Vos données médicales confidentielles sont traitées conformément au secret professionnel.</p>
                                </form>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Satisfaction Banner */}
            <section className="satisfaction-banner-premium">
                <div className="container">
                    <div className="satisfaction-inner" data-aos="fade-up">
                        <div className="satisfaction-text">
                            <h3>L'Excellence par le retour d'expérience</h3>
                            <p>Nous visons la perfection de nos soins. Aidez-nous à affiner notre pratique en participant à notre évaluation qualité.</p>
                        </div>
                        <a
                            href="http://kaaynosbangangte-bot.github.io/questionnaire-satisfaction/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-satisfaction"
                        >
                            Évaluer la clinique
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default AppointmentPage
