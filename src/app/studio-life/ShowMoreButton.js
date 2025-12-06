'use client';
import { useState } from 'react';
import articles from '../../data/life.json'; 
import Link from 'next/link';

const ShowMoreButton = () => {
    const [visibleArticles, setVisibleArticles] = useState(8);

    const handleShowMore = () => {
        setVisibleArticles(prev => prev + 8);
    };

    const articlesToShow = articles.slice(0, visibleArticles);

    return (
        <>
            <div className="blog-grid">
                <div className="blog-container">
                    {articlesToShow.map((article, index) => (
                        <div className="blog-card" key={index}>
                            <div className="blog-card-image">
                                <img src={`/life/${article.image}`} width={1920} height={1080} alt={article.title} />
                            </div>
                            <div className="blog-card-title">
                                <h2>{article.title}</h2>
                            </div>
                            {/* <div className="blog-card-description">
                                <p>{article.shortDescription}</p>
                            </div> */}
                            <div className="blog-card-button">
                                <Link href={`/studio-life/${article.slug}`}>
                                <button>Читать</button>
                                </Link>
                                </div>
                        </div>
                    ))}
                </div>
            </div>
            {articles.length > visibleArticles && (
                <button onClick={handleShowMore} className="show-more-button">
                    Показать еще
                </button>
            )}
        </>
    );
};

export default ShowMoreButton;
