// app/components/AudioPlayer.jsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { FaPlay, FaPause } from 'react-icons/fa';

const AudioPlayer = ({ isPlaying, onTogglePlay }) => {
    const audioRef = useRef(null);

    useEffect(() => {
        if (isPlaying) {
            audioRef.current.play().catch(error => {
                // Autoplay was prevented.
                console.log("Autoplay was prevented by the browser.");
            });
        } else {
            audioRef.current.pause();
        }
    }, [isPlaying]);

    return (
        <>
            <audio ref={audioRef} src="/music/song.mp3" loop />
            <button
                onClick={onTogglePlay}
                className="fixed bottom-20 right-5 bg-gold/80 text-white w-12 h-12 rounded-full flex justify-center items-center z-50 shadow-lg backdrop-blur-sm"
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
            >
                {isPlaying ? <FaPause /> : <FaPlay />}
            </button>
        </>
    );
};

export default AudioPlayer;
