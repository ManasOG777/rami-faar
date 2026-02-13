import React, { useEffect, useRef, useState } from 'react';
import './BirthdayWishes.css';

const BirthdayWishes = () => {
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

    const wishes = [
        { text: 'May your heart bloom like a pink lily.', emoji: '🌸' },
        { text: 'May you always be graceful and nurturing.', emoji: '🌸' },
        { text: 'May our friendship blossom forever.', emoji: '💗' },
        { text: 'May Allah bless you with happiness and peace.', emoji: '💖' },
        { text: 'May we stay bestfriends forever.', emoji: '♾️' }
    ];

    const [petalItems] = useState(() => {
        return [...Array(20)].map((_, i) => ({
            id: i,
            style: {
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${6 + Math.random() * 4}s`
            }
        }));
    });

    return (
        <section className="birthday-wishes section" ref={sectionRef}>
            {/* Floating Petals Background */}
            <div className="wishes-petals">
                {petalItems.map((item) => (
                    <div
                        key={item.id}
                        className="wish-petal"
                        style={item.style}
                    />
                ))}
            </div>

            <div className="container">
                <h2 className="section-title">🌼 Birthday Wishes Garden</h2>

                <div className="wishes-container">
                    {wishes.map((wish, index) => (
                        <div
                            key={index}
                            className={`wish-card ${isVisible ? 'fade-in-wish' : ''}`}
                            style={{ animationDelay: `${index * 0.15}s` }}
                        >
                            <div className="wish-emoji">{wish.emoji}</div>
                            <p className="wish-text">{wish.text}</p>
                            <div className="wish-glow"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BirthdayWishes;
