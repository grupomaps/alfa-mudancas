import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  {
    src: '/WhatsApp Image 2025-10-20 at 14.04.13.jpeg',
    alt: 'Trabalho de mudança Alfa 1',
  },
  {
    src: '/WhatsApp Image 2025-10-20 at 14.04.20.jpeg',
    alt: 'Trabalho de mudança Alfa 2',
  },
  {
    src: '/WhatsApp Image 2025-10-20 at 14.04.26.jpeg',
    alt: 'Trabalho de mudança Alfa 3',
  },
  {
    src: '/WhatsApp Image 2025-10-20 at 14.04.37.jpeg',
    alt: 'Trabalho de mudança Alfa 4',
  },
  {
    src: '/WhatsApp Image 2025-10-20 at 14.04.38.jpeg',
    alt: 'Trabalho de mudança Alfa 5',
  },
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1e3a8a] mb-4">
            Nossos Trabalhos
          </h2>
          <p className="text-xl text-gray-600">
            Veja a qualidade e o cuidado em cada serviço que realizamos
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative group">
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {images.map((image, index) => (
                  <div key={index} className="min-w-full">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-[500px] md:h-[600px] object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-label="Imagem anterior"
            >
              <ChevronLeft size={24} className="text-[#1e3a8a]" />
            </button>

            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-label="Próxima imagem"
            >
              <ChevronRight size={24} className="text-[#1e3a8a]" />
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-white w-8'
                      : 'bg-white/50 hover:bg-white/75'
                  }`}
                  aria-label={`Ir para imagem ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              {currentIndex + 1} / {images.length}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
