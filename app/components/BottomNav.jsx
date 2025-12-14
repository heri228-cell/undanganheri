// app/components/BottomNav.jsx
'use client';

import { FaHome, FaUserFriends, FaCalendarAlt, FaImages, FaEnvelope } from 'react-icons/fa';

const navItems = [
    { href: '#home', icon: FaHome, label: 'Home' },
    { href: '#mempelai', icon: FaUserFriends, label: 'Mempelai' },
    { href: '#acara', icon: FaCalendarAlt, label: 'Acara' },
    { href: '#gallery', icon: FaImages, label: 'Galeri' },
    { href: '#rsvp', icon: FaEnvelope, label: 'Ucapan' },
];

const BottomNav = ({ activeSection }) => {
    return (
        <nav 
            className="fixed bottom-0 left-0 w-full h-16 bg-black/30 backdrop-blur-lg z-40 md:hidden"
            data-aos="fade-up" data-aos-anchor-placement="top-bottom" data-aos-delay="500"
        >
            <div className="flex justify-around items-center h-full">
                {navItems.map((item, index) => {
                    const isActive = ('#' + activeSection) === item.href;
                    return (
                        <a 
                            key={index} 
                            href={item.href} 
                            className={`flex flex-col items-center justify-center transition-colors ${isActive ? 'text-gold' : 'text-gray-300 hover:text-gold'}`}
                            aria-label={item.label}
                        >
                            <item.icon className="w-6 h-6" />
                            <span className="text-xs mt-1">{item.label}</span>
                        </a>
                    );
                })}
            </div>
        </nav>
    );
};

export default BottomNav;
