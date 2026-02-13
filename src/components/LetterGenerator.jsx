import React, { useState } from 'react';
import './LetterGenerator.css';

const LetterGenerator = () => {
    const [showLetter, setShowLetter] = useState(false);
    const [isTyping, setIsTyping] = useState(false);

    const letter = `My Dearest Faar,

Happy Birthday to the most beautiful soul I know! 🌸💖

When I think about you, I see a pink lily – so graceful, so nurturing, so beautiful in every way. The way you care for me is unlike anything I've ever known. You're like a mother's love wrapped in a friend's laughter.

You calm every storm in my heart with your gentle presence. When the world feels heavy, you make it light. When I'm lost, you guide me home. You're my safe place, my comfort, my peace.

Your grace touches everything you do. The way you listen, the way you understand without judgment, the way you make everyone around you feel loved – it's pure magic. You have this incredible ability to nurture not just me, but everyone lucky enough to know you.

I know I tease you sometimes (okay, maybe more than sometimes! 😄), but it's only because you bring out the playful side of me. You make life so much fun, so much brighter, so much more meaningful.

Thank you for being you. Thank you for being there through everything – the ups, the downs, the silly moments, and the serious ones. Thank you for being my bestfriend, my pillar of strength, my everything.

No matter what happens, no matter where life takes us, I promise you this – we'll stay bestfriends forever. You and me, always. ♾️

Happy Birthday, my dear Faar! May Allah bless you with all the happiness, peace, and love in the world. May your heart bloom as beautifully as the pink lily that reminds me of you.

Forever yours,
Your Rami 🌸💞`;

    const handleGenerateLetter = () => {
        setIsTyping(true);
        setShowLetter(true);
    };

    return (
        <section className="letter-generator section">
            <div className="container">
                <h2 className="section-title">Letter from Your Forever Person 💌</h2>

                <div className="letter-container">
                    {!showLetter ? (
                        <div className="letter-prompt">
                            <div className="envelope">
                                <div className="envelope-flap">✉️</div>
                            </div>
                            <button className="btn btn-primary generate-btn" onClick={handleGenerateLetter}>
                                💖 Generate Letter
                            </button>
                        </div>
                    ) : (
                        <div className="letter-paper">
                            <div className="paper-decoration top-left">🌸</div>
                            <div className="paper-decoration top-right">🌻</div>
                            <div className="paper-decoration bottom-left">🌹</div>
                            <div className="paper-decoration bottom-right">🌷</div>

                            <div className={`letter-content ${isTyping ? 'typing-effect' : ''}`}>
                                {letter.split('\n').map((line, index) => (
                                    <p key={index} className="letter-line">
                                        {line || '\u00A0'}
                                    </p>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default LetterGenerator;
