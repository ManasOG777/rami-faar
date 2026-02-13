import React, { useEffect, useRef, useState } from 'react';
import './MemoryVideos.css';

const MemoryVideos = () => {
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

    // Add your videos here!
    // For local videos: Put video files in public/videos/ folder (e.g., video1.mp4, video2.mp4)
    // For YouTube: Use the embed URL from YouTube's share button
    const videos = [
        {
            type: 'local',  // Change to 'local' and add your video filename
            url: '/videos/video1.mp4',  // Put video1.mp4 in public/videos/
            caption: 'The day I realized you are my forever person. 🌸'
        },
        {
            type: 'local',  // You can add more videos
            url: '/videos/video2.mp4',  // Put video2.mp4 in public/videos/
            caption: 'Every memory with you is my favorite. 💖'
        }
        // To add YouTube instead:
        // {
        //     type: 'youtube',
        //     url: 'https://www.youtube.com/embed/VIDEO_ID',
        //     caption: 'Your caption here'
        // }
    ];

    // Generate petals for each video on mount
    const [videoPetals] = useState(() => {
        return videos.map((_, videoIndex) => {
            return [...Array(8)].map((_, i) => ({
                id: `v${videoIndex}-p${i}`,
                style: {
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`,
                    animationDuration: `${3 + Math.random() * 2}s`
                }
            }));
        });
    });

    return (
        <section className="memory-videos section" ref={sectionRef}>
            <div className="container">
                <h2 className="section-title">🎬 Our Beautiful Moments</h2>

                <div className="videos-container">
                    {videos.map((video, index) => (
                        <div
                            key={index}
                            className={`video-wrapper ${isVisible ? 'fade-in-video' : ''}`}
                            style={{ animationDelay: `${index * 0.3}s` }}
                        >
                            <div className="floral-frame">
                                <div className="frame-corner tl">🌸</div>
                                <div className="frame-corner tr">🌸</div>
                                <div className="frame-corner bl">🌸</div>
                                <div className="frame-corner br">🌸</div>

                                <div className="video-box">
                                    {video.type === 'placeholder' && (
                                        <div className="video-placeholder">
                                            <div className="play-button">
                                                <div className="heart-pulse">❤️</div>
                                            </div>
                                            <p className="placeholder-text">Add your special video here</p>
                                            <p className="placeholder-hint">
                                                Replace with YouTube embed, Google Drive link, or upload your own video
                                            </p>
                                        </div>
                                    )}

                                    {video.type === 'youtube' && (
                                        <iframe
                                            src={video.url}
                                            title={video.caption}
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        />
                                    )}

                                    {video.type === 'local' && (
                                        <video
                                            controls
                                            controlsList="nodownload"
                                            className="local-video"
                                        >
                                            <source src={video.url} type="video/mp4" />
                                            Your browser does not support the video tag.
                                        </video>
                                    )}
                                </div>

                                <p className="video-caption">{video.caption}</p>
                            </div>

                            {/* Floating petals around videos */}
                            <div className="video-petals">
                                {videoPetals[index].map((item) => (
                                    <div
                                        key={item.id}
                                        className="floating-petal"
                                        style={item.style}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MemoryVideos;
