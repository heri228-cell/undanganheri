// app/components/Rsvp.jsx
'use client';

import { useState } from 'react';

// Dummy data for wishes, simulating a database
const initialWishes = [
    { name: 'Budi Santoso', confirmation: 'Hadir', message: 'Selamat Heri & Fitri! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Aamiin.' },
    { name: 'Citra Lestari', confirmation: 'Tidak Hadir', message: 'Selamat atas pernikahannya! Maaf belum bisa hadir, tapi doaku menyertai kalian berdua.' },
];

const Rsvp = () => {
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [confirmation, setConfirmation] = useState('Hadir');
    const [wishes, setWishes] = useState(initialWishes);
    const [copied, setCopied] = useState(null);

    const handleCopy = (accountNumber) => {
        navigator.clipboard.writeText(accountNumber);
        setCopied(accountNumber);
        setTimeout(() => setCopied(null), 2000); // Reset after 2 seconds
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name && message) {
            const newWish = { name, confirmation, message };
            setWishes([newWish, ...wishes]);
            setName('');
            setMessage('');
        }
    };

    return (
        <section id="rsvp" className="h-screen snap-start px-6 font-poppins pt-16">
            <div className="container mx-auto max-w-4xl overflow-y-auto py-12">
                {/* --- Kirim Hadiah --- */}
                <div className="text-center mb-8 md:mb-16" data-aos="fade-up">
                    <h2 className="font-serif text-4xl md:text-5xl text-gold mb-4">Kirim Hadiah</h2>
                    <p className="text-gray-300 mb-8">Doa restu Anda adalah hadiah terindah bagi kami. Namun, jika Anda ingin mengirimkan tanda kasih, kami dengan senang hati menerimanya.</p>
                    <div className="flex flex-col md:flex-row justify-center gap-6">
                        {/* Bank Card 1 */}
                        <div className="bg-black/20 p-6 rounded-lg text-center flex-1">
                            <h3 className="text-xl font-semibold text-white">Bank Omahku</h3>
                            <p className="text-2xl text-gold my-2">nang omah ae</p>
                            <p className="text-gray-300 mb-4">a.n. Heri Suharyadi, S.Kom</p>
                            <button onClick={() => handleCopy('1234567890')} className="bg-gold text-white py-2 px-4 rounded-lg text-sm">
                                {copied === '1234567890' ? 'Tersalin!' : 'Salin No. Rek'}
                            </button>
                        </div>
                        {/* Bank Card 2 */}
                        <div className="bg-black/20 p-6 rounded-lg text-center flex-1">
                            <h3 className="text-xl font-semibold text-white">Bank Titil</h3>
                            <p className="text-2xl text-gold my-2">podo</p>
                            <p className="text-gray-300 mb-4">a.n. Risca Ajeng Cartina, S.Pd</p>
                            <button onClick={() => handleCopy('0987654321')} className="bg-gold text-white py-2 px-4 rounded-lg text-sm">
                                {copied === '0987654321' ? 'Tersalin!' : 'Salin No. Rek'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* --- Form Ucapan --- */}
                <div className="text-center" data-aos="fade-up" data-aos-delay="100">
                    <h2 className="font-serif text-4xl md:text-5xl text-gold mb-4 md:mb-8">Ucapan & Doa</h2>
                    <form onSubmit={handleSubmit} className="bg-black/20 p-8 rounded-lg">
                        <div className="mb-4">
                            <input type="text" placeholder="Nama Anda" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 rounded bg-gray-800/50 text-white border border-gold/30 focus:border-gold focus:ring-gold" required />
                        </div>
                        <div className="mb-4">
                            <textarea placeholder="Tulis ucapan Anda di sini..." value={message} onChange={(e) => setMessage(e.target.value)} className="w-full p-3 rounded bg-gray-800/50 text-white border border-gold/30 focus:border-gold focus:ring-gold" rows="4" required></textarea>
                        </div>
                        <div className="mb-6">
                            <p className="text-white mb-2">Konfirmasi Kehadiran:</p>
                            <div className="flex justify-center gap-4">
                                <label className="flex items-center text-white cursor-pointer">
                                    <input type="radio" name="confirmation" value="Hadir" checked={confirmation === 'Hadir'} onChange={(e) => setConfirmation(e.target.value)} className="mr-2 accent-gold" />
                                    Hadir
                                </label>
                                <label className="flex items-center text-white cursor-pointer">
                                    <input type="radio" name="confirmation" value="Tidak Hadir" checked={confirmation === 'Tidak Hadir'} onChange={(e) => setConfirmation(e.target.value)} className="mr-2 accent-gold" />
                                    Tidak Hadir
                                </label>
                            </div>
                        </div>
                        <button type="submit" className="bg-gold text-white py-3 px-8 rounded-lg transition-transform hover:scale-105">Kirim Ucapan</button>
                    </form>
                </div>

                {/* --- Daftar Ucapan --- */}
                <div className="mt-8 md:mt-16" data-aos="fade-up" data-aos-delay="200">
                    <h3 className="font-serif text-3xl text-gold text-center mb-4 md:mb-8">Daftar Ucapan ({wishes.length})</h3>
                    <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                        {wishes.map((wish, index) => (
                            <div key={index} className="bg-black/20 p-4 rounded-lg">
                                <div className="flex justify-between items-center mb-2">
                                    <p className="font-semibold text-white">{wish.name}</p>
                                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${wish.confirmation === 'Hadir' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                                        {wish.confirmation}
                                    </span>
                                </div>
                                <p className="text-gray-300 text-sm">{wish.message}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Rsvp;
