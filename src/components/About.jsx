import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function About() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <section id="about" className="about">
            <div className="container about-wrapper">
                <div className="about-content-refined" data-aos="fade-right">
                    <div className="about-subtitle-row">
                        <div className="about-dash"></div>
                        <span className="about-subtitle-text">Qui Sommes-Nous</span>
                    </div>
                    <h2 className="about-title-refined">
                        Une dentisterie attentive pour une <span>vie meilleure.</span>
                    </h2>
                    <p className="about-description-refined">
                        Chez <strong>Global Dental Clinic</strong>, nous pensons qu'un sourire sain est important pour votre quotidien. Notre clinique dispose des équipements nécessaires pour offrir des soins précis et confortables.
                        <br /><br />
                        Notre équipe de spécialistes dévoués s'engage à vous fournir des traitements personnalisés dans un environnement relaxant et professionnel.
                    </p>
                    <a href="/about" className="btn-about">Découvrir Notre Clinique</a>
                </div>

                <div className="about-image-refined" data-aos="fade-left">
                    <img src="/images/about/about-1.jpg" alt="Global Dental Clinic Interior" className="img-rounded" />
                </div>
            </div>
        </section>
    );
}

export default About;
