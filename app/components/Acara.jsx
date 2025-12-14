// app/components/Acara.jsx
'use client';

import { useState, useEffect } from 'react';

const ResepsiIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10h6c2-1 2.657-1.343 2.657-1.343a8 8 0 010 10zM5 18a8.003 8.003 0 0110.607-6.55M15 18a8.003 8.003 0 00-10.607-6.55" />
    </svg>
);


const Acara = () => {
    // Set your wedding date here
    const targetDate = new Date('2025-12-27T11:00:00');
    const [hasMounted, setHasMounted] = useState(false);

    const calculateTimeLeft = () => {
        const difference = +targetDate - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                Hari: Math.floor(difference / (1000 * 60 * 60 * 24)),
                Jam: Math.floor((difference / (1000 * 60 * 60)) % 24),
                Menit: Math.floor((difference / 1000 / 60) % 60),
                Detik: Math.floor((difference / 1000) % 60),
            };
        } else {
            timeLeft = { Hari: 0, Jam: 0, Menit: 0, Detik: 0 };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState({});

    useEffect(() => {
        setHasMounted(true);

        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <section id="acara" className="h-screen snap-start flex flex-col justify-center items-center px-6 font-poppins">
            <div className="container mx-auto text-center overflow-y-auto py-8">
                <h2 className="font-serif text-4xl md:text-5xl text-gold mb-8 md:mb-12" data-aos="fade-up">Wedding Details</h2>

                {/* Countdown Timer */}
                {hasMounted && (
                    <div className="grid grid-cols-4 gap-4 max-w-md mx-auto mb-8 md:mb-16" data-aos="fade-up" data-aos-delay="100">
                        {Object.entries(timeLeft).map(([unit, value]) => (
                            <div key={unit} className="bg-black/20 p-4 rounded-lg shadow-lg flex flex-col items-center justify-center">
                                <p className="text-3xl md:text-4xl font-semibold text-white">{value !== undefined ? value : '0'}</p>
                                <p className="text-sm text-gray-300">{unit}</p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Event Details */}
                <div className="flex justify-center max-w-2xl mx-auto">
                    {/* Resepsi */}
                    <div className="bg-black/20 p-8 rounded-lg shadow-lg w-full" data-aos="fade-up" data-aos-delay="200">
                        <div className="flex justify-center mb-4"><ResepsiIcon /></div>
                        <h3 className="font-serif text-3xl text-gold mb-4">Resepsi</h3>
                        <p className="text-lg font-semibold text-white">Sabtu, 27 Desember 2025</p>
                        <p className="text-gray-300 mb-4">Pukul 11:00 - 15:00 WIB</p>
                        <p className="text-gray-300">Kediaman Mempelai Pria</p>
                        <p className="text-gray-400 text-sm">Jl. Lapangan, no.1, RT/RW 02/04, Desa Pakijangan, Kec. Wonorejo, Pasuruan</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=Pakijangan,Wonorejo,Pasuruan" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block bg-gold text-white py-2 px-6 rounded-lg transition-transform hover:scale-105">
                            Lihat Peta
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Acara;
