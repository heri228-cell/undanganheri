// app/components/LoveStory.jsx
'use client';

const storyData = [
    {
        year: '2023',
        title: 'Pertama Bertemu',
        description: 'Pada suatu hari yang cerah, takdir mempertemukan kami melalui lingkaran pertemanan. Sebuah sapaan sederhana menjadi awal dari segalanya.',
        aos: 'fade-right'
    },
    {
        year: '2023',
        title: 'Menjalin Kasih',
        description: 'Setelah saling mengenal lebih dalam, kami menyadari adanya kecocokan dan memutuskan untuk merajut benang-benang kasih bersama.',
        aos: 'fade-left'
    },
    {
        year: '2025',
        title: 'Lamaran',
        description: 'Dengan restu keluarga, kami mengambil langkah yang lebih serius. Sebuah janji diucapkan sebagai tanda kesetiaan untuk masa depan.',
        aos: 'fade-right'
    },
    {
        year: '2025',
        title: 'Menuju Hari Bahagia',
        description: 'Dan kini, kami berdiri di ambang pintu gerbang pernikahan, siap untuk memulai babak baru kehidupan kami sebagai satu keluarga.',
        aos: 'fade-left'
    }
];

const LoveStory = () => {
    return (
        <section id="love-story" className="h-screen snap-start flex flex-col justify-center items-center px-6 font-poppins">
            <div className="container mx-auto text-center">
                <h2 className="font-serif text-4xl md:text-5xl text-gold mb-8 md:mb-16" data-aos="fade-up">
                    Our Love Story
                </h2>

                <div className="relative">
                    {/* The timeline */}
                    <div className="absolute left-1/2 top-0 h-full w-0.5 bg-gold/30 transform -translate-x-1/2"></div>
                    
                    {storyData.map((story, index) => (
                        <div key={index} className="mb-12 flex justify-center items-center w-full">
                            <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'}`}>
                                <div data-aos={story.aos}>
                                    {/* The dot on the timeline */}
                                    <div className={`hidden md:block absolute top-1/2 w-4 h-4 bg-gold rounded-full transform -translate-y-1/2 ${index % 2 === 0 ? 'right-[-8.5px]' : 'left-[-7.5px]'}`}></div>
                                    
                                    <p className="text-2xl font-serif text-gold mb-1">{story.year}</p>
                                    <h3 className="text-xl font-semibold text-white mb-2">{story.title}</h3>
                                    <p className="text-gray-300 text-sm">{story.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LoveStory;
