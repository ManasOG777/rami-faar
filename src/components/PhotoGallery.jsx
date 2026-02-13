import React, { useEffect, useRef, useState } from 'react';
import './PhotoGallery.css';

const PhotoGallery = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    // User can replace these placeholder images with actual photos
    const photos = [
        {
            src: '/photos/photo1.jpg', // User will add actual photos to public/photos/
            caption: 'Our happiest day 🌸',
            alt: 'Memory 1'
        },
        {
            src: '/photos/photo2.jpg',
            caption: 'Laughing until we cried 🌸',
            alt: 'Memory 2'
        },
        {
            src: '/photos/photo3.jpg',
            caption: 'Forever together 🌸',
            alt: 'Memory 3'
        }
    ];

    return (
        <section className="photo-gallery section" ref={sectionRef}>
            <div className="container">
                <h2 className="section-title">📸 Our Sweetest Memories</h2>

                <div className="photos-grid">
                    {photos.map((photo, index) => (
                        <div
                            key={index}
                            className={`polaroid ${isVisible ? 'fade-in-polaroid' : ''}`}
                            style={{ animationDelay: `${index * 0.2}s` }}
                        >
                            <div className="polaroid-frame">
                                <div className="photo-container">
                                    <img src={photo.src} alt={photo.alt} />
                                </div>
                                <p className="photo-caption">{photo.caption}</p>
                            </div>

                            {/* Decorative flowers */}
                            <div className="photo-decoration">
                                <span className="deco-flower">🌸</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PhotoGallery;
