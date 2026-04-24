import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

function Testimonials() {
    const testimonials = [
        {
            name: 'Arlette M.',
            text: 'Une clinique véritablement impeccable. Le niveau de soin et l\'équipement moderne ont rendu mon intervention complexe fluide et sans douleur.',
            role: 'Patient(e)',
        },
        {
            name: 'Patrick D.',
            text: 'J\'ai toujours été anxieux chez le dentiste avant de découvrir Global Dental Clinic. Les docteurs sont incroyablement patients et professionnels.',
            role: 'Patient(e)',
        },
        {
            name: 'Michael S.',
            text: 'Je recommande vivement pour tous ceux qui recherchent une dentisterie de pointe. Les résultats de mon traitement esthétique ont dépassé toutes mes attentes.',
            role: 'Patient(e)',
        }
    ]

    return (
        <section className="testimonials-premium">
            <div className="container">
                <div className="testimonials-header-premium">
                    <h4 className="testimonials-subtitle-premium">Témoignages</h4>
                    <h2 className="testimonials-title-premium">Ce que disent nos patients</h2>
                </div>

                <div className="testimonials-grid-premium">
                    {testimonials.map((t, index) => (
                        <div key={index} className="testimonial-card-premium">
                            <div className="quote-mark">“</div>
                            <p className="testimonial-text-premium">{t.text}</p>
                            <div className="testimonial-author-premium">
                                <h4>{t.name}</h4>
                                <span>{t.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Testimonials
