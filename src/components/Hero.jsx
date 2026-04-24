import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

function Hero() {
    const slides = [
        {
            id: 1,
            image: '/images/hero/hero-1.jpg',
            subtitle: 'Souriez en toute confiance, chaque jour',
            title: 'Des Soins Continus\n24h/24 & 7j/7',
            description: 'Nous prenons soin de vous grâce à des traitements bucco-dentaires modernes, sûrs et adaptés à toute la famille. Notre équipe vous accompagne vers une santé durable.',
            cta: 'Explorer Nos Services'
        },
        {
            id: 2,
            image: '/images/hero/hero-2.jpg',
            subtitle: 'Équipements adaptés',
            title: 'Un Plateau Technique\nComplet',
            description: 'Nous disposons des outils nécessaires pour vous proposer des soins attentifs et le confort que vous attendez. Notre équipe vous accompagne vers une santé durable.',
            cta: 'Découvrir nos équipements'
        },
        {
            id: 3,
            image: '/images/hero/hero-3.jpg',
            subtitle: "Une Équipe Dévouée",
            title: 'Des Professionnels\nÀ Votre Écoute',
            description: 'Notre équipe s’engage chaque jour à proposer des soins attentifs, personnalisés et adaptés aux besoins de chaque patient.',
            cta: "Rencontrez l'équipe"
        }
    ];

    return (
        <section className="hero-premium-full">
            <Swiper
                modules={[Autoplay, Pagination, EffectFade]}
                effect={'fade'}
                speed={1500}
                autoplay={{
                    delay: 5500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                    renderBullet: function (index, className) {
                        return '<span class="' + className + ' hero-custom-bullet"></span>';
                    },
                }}
                loop={true}
                className="hero-swiper-container"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <div
                            className="hero-slide-premium"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        >
                            {/* Cinematic deep gradient overlay */}
                            <div className="hero-cinematic-overlay"></div>

                            <div className="container hero-content-container">
                                <div className="hero-glass-card animate-fade-in-up">
                                    <div className="hero-badge-glass">
                                        <span className="badge-dot"></span>
                                        {slide.subtitle}
                                    </div>
                                    <h1 className="hero-title-premium">
                                        {slide.title.split('\n').map((line, idx) => (
                                            <span key={idx} className="title-line">{line}</span>
                                        ))}
                                    </h1>
                                    <p className="hero-desc-premium">{slide.description}</p>
                                    <div className="hero-actions-premium">
                                        <a href="#services" className="btn-premium-solid">
                                            {slide.cta}
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                                        </a>
                                        <a href="/appointment" className="btn-premium-outline">
                                            Prendre Rendez-vous
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}

export default Hero;
