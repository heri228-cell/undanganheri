// app/components/Mempelai.jsx
'use client';

import Image from 'next/image';

const Mempelai = () => {
  return (
    <section id="mempelai" className="h-screen snap-start flex flex-col justify-center items-center px-6">
      <div className="container mx-auto text-center overflow-y-auto py-8">
        <p 
          className="text-base mb-4"
          data-aos="fade-up"
        >
          Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta'ala, kami bermaksud
          menyelenggarakan pernikahan putra-putri kami:
        </p>

        {/* Mempelai Pria */}
        <div className="my-8 md:my-12" data-aos="fade-up">
          <div className="w-48 h-48 md:w-56 md:h-56 mx-auto rounded-full overflow-hidden border-4 border-solid border-[#d4a373] shadow-lg relative">
            <Image
              src="/images/mempelai-pria.jpg" // Ganti dengan path gambar Anda
              alt="Mempelai Pria"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              style={{ objectFit: 'cover' }}
              className="transition-transform duration-500 hover:scale-110"
            />
          </div>
          <h3 className="font-serif text-4xl md:text-5xl text-[#d4a373] mt-6">
            Heri
          </h3>
          <p className="mt-2 text-lg font-semibold">Heri Suharyadi, S.Kom</p>
          <p className="mt-1 text-sm">
            Putra dari Tjipto Moyo & Ibu Titik Sulistyowati,S.Pd
          </p>
        </div>

        <div className="flex justify-center items-center my-4 md:my-8" data-aos="zoom-in" data-aos-delay="100">
            <span className="font-serif text-6xl text-[#d4a373]">&amp;</span>
        </div>

        {/* Mempelai Wanita */}
        <div className="my-8 md:my-12" data-aos="fade-up" data-aos-delay="200">
          <div className="w-48 h-48 md:w-56 md:h-56 mx-auto rounded-full overflow-hidden border-4 border-solid border-[#d4a373] shadow-lg relative">
            <Image
              src="/images/mempelai-wanita.jpg" // Ganti dengan path gambar Anda
              alt="Mempelai Wanita"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              style={{ objectFit: 'cover' }}
              className="transition-transform duration-500 hover:scale-110"
            />
          </div>
          <h3 className="font-serif text-4xl md:text-5xl text-[#d4a373] mt-6">
            Risca
          </h3>
          <p className="mt-2 text-lg font-semibold">Risca Ajeng Cartina, S.Pd</p>
          <p className="mt-1 text-sm">
            Putri dari Bapak H.M. Suparto,S.Pd & Ibu Hj. Siti Fatimah
          </p>
        </div>
      </div>
    </section>
  );
};

export default Mempelai;