import { newsArticles } from '../data/newsData'
import { useState } from 'react'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'

function NewsPage() {
    const [expandedId, setExpandedId] = useState(null);

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };
    return (
        <div className="news-page-modern">
            {/* Shared Premium Hero */}
            <div className="page-hero-premium" style={{backgroundImage: 'url(/images/news-hero.jpg)'}} data-aos="fade-in">
                <div className="hero-overlay"></div>
                <div className="container hero-inner">
                    <span className="hero-badge">Actualités</span>
                    <h1 className="hero-heading">Restez informé des activités de votre clinique</h1>
                </div>
            </div>

            {/* News Grid Section */}
            <section className="news-page-grid-section">
                <div className="container">
                    <div className="news-grid-refined">
                        {newsArticles.map((article, index) => (
                            <div key={article.id} className="news-page-item-wrapper">
                                <article
                                    className={`news-card-refined ${expandedId === article.id ? 'expanded' : ''}`}
                                    data-aos="fade-up"
                                    data-aos-delay={index * 100}
                                >
                                    <div className="news-image-refined">
                                        <img src={article.image} alt={article.title} />
                                        <div className="news-date-badge-refined">{article.date}</div>
                                    </div>
                                    <div className="news-content-refined">
                                        <span className="news-category-badge">{article.category}</span>
                                        <h3 className="news-article-title-refined">{article.title}</h3>
                                        <p className="news-excerpt-refined">{article.excerpt}</p>

                                        {expandedId === article.id && (
                                            <div
                                                className="news-full-content-expanded"
                                                dangerouslySetInnerHTML={{ __html: article.fullContent }}
                                            />
                                        )}

                                        <button
                                            className="news-read-more-btn"
                                            onClick={() => toggleExpand(article.id)}
                                        >
                                            {expandedId === article.id ? (
                                                <>Réduire <FiChevronUp /></>
                                            ) : (
                                                <>Lire la suite <FiChevronDown /></>
                                            )}
                                        </button>
                                    </div>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default NewsPage
