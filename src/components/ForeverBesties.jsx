import React, { useState } from 'react';
import './ForeverBesties.css';

const ForeverBesties = () => {
    const [sparkleItems] = useState(() => {
        return [...Array(10)].map((_, i) => ({
            id: i,
            style: {
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
                animationDelay: `${Math.random() * 2}s`
            }
        }));
    });

    return (
        <section className="forever-besties section">
            <div className="container">
                {/* Floral Arch */}
                <div className="floral-arch">
                    <div className="arch-flower left top">🌸</div>
                    <div className="arch-flower left middle">🌸</div>
                    <div className="arch-flower left bottom">🌸</div>
                    <div className="arch-flower right top">🌸</div>
                    <div className="arch-flower right middle">🌸</div>
                    <div className="arch-flower right bottom">🌸</div>
                    <div className="arch-flower center top">🌸</div>
                </div>

                {/* Main Content */}
                <div className="besties-content">
                    <div className="heartbeat-line">
                        <svg viewBox="0 0 200 40" className="heartbeat-svg">
                            <path
                                d="M 0,20 L 40,20 L 50,10 L 60,30 L 70,15 L 80,20 L 120,20 L 130,10 L 140,30 L 150,15 L 160,20 L 200,20"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                        </svg>
                    </div>

                    <div className="besties-box glassmorphism">
                        <h2 className="besties-title">
                            Rami & Faar
                        </h2>
                        <p className="besties-subtitle">
                            Bestfriends Forever ♾️🌸💖
                        </p>

                        {/* Sparkle Effects */}
                        <div className="sparkle-container">
                            {sparkleItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="besties-sparkle"
                                    style={item.style}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="heartbeat-line">
                        <svg viewBox="0 0 200 40" className="heartbeat-svg">
                            <path
                                d="M 0,20 L 40,20 L 50,30 L 60,10 L 70,25 L 80,20 L 120,20 L 130,30 L 140,10 L 150,25 L 160,20 L 200,20"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ForeverBesties;
