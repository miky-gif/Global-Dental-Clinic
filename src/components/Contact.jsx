import { useState } from 'react'
import { FiPhone, FiMail, FiMapPin, FiClock, FiRefreshCw } from 'react-icons/fi'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function Contact() {
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    })

    const handleChange = (e) => {
        const { id, value } = e.target
        setFormData(prev => ({
            ...prev,
            [id]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            await addDoc(collection(db, 'messages'), {
                ...formData,
                source: 'Home Contact Premium',
                status: 'unread',
                createdAt: serverTimestamp()
            })

            toast.success('Message envoyé avec succès. Nous vous répondrons sous peu.')
            setFormData({
                name: '',
                email: '',
                phone: '',
                message: ''
            })
        } catch (error) {
            console.error('Error sending message:', error)
            toast.error('Impossible d\'envoyer le message. Veuillez réessayer ou nous appeler directement.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="contact-premium" id="contact">
            <ToastContainer />
            <div className="container">
                <div className="contact-wrapper-premium">
                    <div className="contact-info-panel" data-aos="fade-right">
                        <span className="contact-badge-premium">Contactez-Nous</span>
                        <h2 className="contact-title-premium">Nous sommes là pour vous redonner le sourire</h2>
                        <p className="contact-desc-premium">
                            Contactez-nous pour planifier votre prochain rendez-vous ou pour consulter nos experts concernant vos préoccupations dentaires.
                        </p>

                        <div className="contact-details-grid">
                            <div className="contact-item-premium">
                                <div className="icon-circle"><FiPhone /></div>
                                <div className="detail-text">
                                    <strong>Téléphone</strong>
                                    <span>+237 233 444 568</span>
                                </div>
                            </div>
                            <div className="contact-item-premium">
                                <div className="icon-circle"><FiMail /></div>
                                <div className="detail-text">
                                    <strong>Email</strong>
                                    <span>GlobalDentalClinic@yahoo.com</span>
                                </div>
                            </div>
                            <div className="contact-item-premium">
                                <div className="icon-circle"><FiMapPin /></div>
                                <div className="detail-text">
                                    <strong>Adresse</strong>
                                    <span>Douala, Cameroun</span>
                                </div>
                            </div>
                            <div className="contact-item-premium">
                                <div className="icon-circle"><FiClock /></div>
                                <div className="detail-text">
                                    <strong>Horaires</strong>
                                    <span>Lun-Ven: 8h - 18h<br/>Sam: 9h - 14h</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-panel" data-aos="fade-left">
                        <form className="form-premium" onSubmit={handleSubmit}>
                            <h3>Envoyer un Message</h3>
                            <div className="form-row-premium">
                                <div className="input-group">
                                    <label htmlFor="name">Nom Complet</label>
                                    <input
                                        type="text"
                                        id="name"
                                        placeholder="Jean Dupont"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label htmlFor="email">Adresse Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="jean@exemple.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="input-group">
                                <label htmlFor="phone">Numéro de Téléphone</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    placeholder="+1 (555) 000-0000"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <label htmlFor="message">Comment pouvons-nous vous aider ?</label>
                                <textarea
                                    id="message"
                                    placeholder="Décrivez vos symptômes ou votre demande..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="4"
                                ></textarea>
                            </div>
                            <button type="submit" className="btn-submit-premium" disabled={loading}>
                                {loading ? <><FiRefreshCw className="spin" /> Envoi en cours...</> : 'Envoyer le Message'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
