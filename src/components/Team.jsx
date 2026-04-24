import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'swiper/css';
import 'swiper/css/pagination';

function Team() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    const team = [
        {
            id: 1,
            name: "Dr SI MVONDO M Marie Michèle ",
            role: "Chirurgien Dentiste",
            image: "/images/team/Dr si mvondo M marie.jpg"
        },
        {
            id: 2,
            name: "Dr NAYANG Innocent ",
            role: "Chirurgien Dentiste",
            image: "/images/team/dr nayang innocent.jpg"
        },
        {
            id: 3,
            name: "Mme YOUGOUA NGATCHOUE Olivia Armelle",
            role: "Secrétaire/ assistante dentaire ",
            image: "/images/team/Mme YOUGOUA NGATCHOUE Olivia Armelle.jpg"
        },
        {
            id: 4,
            name: "Mme DJEUPA NKOUAMO Alvine Dulriche",
            role: "Assistante dentaire",
            image: "/images/team/Mme DJEUPA NKOUAMO Alvine Dulriche.jpg"
        }
    ];

    return (
        <section id="team" className="team-refined">
            <div className="container">
                <div className="team-header-refined" data-aos="fade-up">
                    <span className="team-subtitle-refined">Nos Spécialistes</span>
                    <h2 className="team-title-refined">Rencontrez l'Équipe Médicale</h2>
                    <p className="services-description-refined">
                        Des professionnels dévoués engagés pour votre santé bucco-dentaire et votre confort.
                    </p>
                </div>

                <div className="team-grid-refined" data-aos="fade-up" data-aos-delay="200">
                    <Swiper
                        modules={[Autoplay, Pagination]}
                        spaceBetween={32}
                        slidesPerView={1}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 4 }
                        }}
                        className="team-swiper-modern"
                    >
                        {team.map((member) => (
                            <SwiperSlide key={member.id}>
                                <div className="team-card-refined">
                                    <div className="team-image-refined">
                                        <img src={member.image} alt={member.name} />
                                    </div>
                                    <div className="team-info-refined">
                                        <h3 className="team-name-refined">{member.name}</h3>
                                        <span className="team-role-refined">{member.role}</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
}

export default Team;
