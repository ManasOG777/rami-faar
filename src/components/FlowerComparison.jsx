import React, { useEffect, useRef, useState } from 'react';
import './FlowerComparison.css';

const FlowerComparison = () => {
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

    return (
        <section className="flower-comparison section" ref={sectionRef}>
            <div className="container">
                <h2 className="section-title">You Are Like... 🌷</h2>

                <div className="flowers-grid single-flower">
                    <div
                        className={`flower-card lily-card ${isVisible ? 'fade-in-card' : ''}`}
                    >
                        <div className="flower-emoji">🌸</div>
                        <h3 className="flower-title">You are like a pink lily</h3>
                        <p className="flower-description">
                            Graceful and nurturing. You care for me like a mother and calm every storm in my heart.
                            You're my safe place, my comfort, and my forever bestfriend.
                        </p>

                        {/* Hover Effect Elements */}
                        <div className="card-glow"></div>
                        <div className="petal-effect">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="mini-petal" style={{ '--i': i }} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FlowerComparison;
