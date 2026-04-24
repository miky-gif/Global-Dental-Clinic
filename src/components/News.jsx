import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

import { newsArticles } from '../data/newsData'

function News() {
    const displayArticles = newsArticles.slice(0, 3);

    return (
        <section className="news-premium" id="actualites">
            <div className="container">
                <div className="news-header-premium" data-aos="fade-up">
                    <h4 className="news-subtitle-premium">Dernières Actualités</h4>
                    <h2 className="news-title-premium">Actualités Global Dental Clinic</h2>
                    <p className="news-desc-premium">
                        Découvrez nos dernières avancées, les témoignages de réussite de nos patients et les conseils d'experts pour préserver un sourire parfait.
                    </p>
                </div>

                <div className="news-grid-premium">
                    {displayArticles.map((article, index) => (
                        <article
                            key={index}
                            className="news-card-premium"
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            <div className="news-image-wrapper">
                                <img src={article.image} alt={article.title} />
                                <div className="news-date-strip">{article.date}</div>
                            </div>
                            <div className="news-content-panel">
                                <h3 className="news-headline">{article.title}</h3>
                                <p className="news-excerpt-text">{article.excerpt}</p>
                                <Link to="/actualites" className="news-read-more">
                                    Lire l'Article <FiArrowRight />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default News
