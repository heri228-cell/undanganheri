// app/components/Gallery.jsx
'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';
import Image from 'next/image';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const galleryImages = [
    '/images/gallery/1.jpeg',
    '/images/gallery/2.jpeg',
    '/images/gallery/3.jpeg',
    '/images/gallery/4.jpeg',
    '/images/gallery/5.jpeg',
    '/images/gallery/6.jpeg',
];

const Gallery = () => {
    return (
        <section id="gallery" className="h-screen snap-start flex flex-col justify-center items-center bg-black/10">
            <div className="container mx-auto text-center px-6">
                <h2 className="font-serif text-4xl md:text-5xl text-gold mb-12" data-aos="fade-up">
                    Our Moments
                </h2>
                <div data-aos="fade-up" data-aos-delay="100">
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
                        effect="coverflow"
                        grabCursor={true}
                        centeredSlides={true}
                        slidesPerView={'auto'}
                        loop={true}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        coverflowEffect={{
                            rotate: 50,
                            stretch: 0,
                            depth: 100,
                            modifier: 1,
                            slideShadows: true,
                        }}
                        pagination={{ clickable: true }}
                        navigation={true}
                        className="mySwiper max-w-4xl"
                    >
                        {galleryImages.map((src, index) => (
                            <SwiperSlide key={index} className="w-[300px] md:w-[450px]">
                                <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
                                    <Image
                                        src={src}
                                        alt={`Gallery image ${index + 1}`}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                        className="bg-gray-700" // Placeholder color
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
            <style jsx global>{`
                .swiper-button-next, .swiper-button-prev {
                    color: #d4a373; /* gold color */
                }
                .swiper-pagination-bullet-active {
                    background-color: #d4a373; /* gold color */
                }
            `}</style>
        </section>
    );
};

export default Gallery;
