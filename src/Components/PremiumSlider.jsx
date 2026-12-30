import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import products from "../Data/Products";

const PremiumSlider = () => {
  const images = products.slice(0, 5).map((product) => product.thumbnail);



  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[390px] w-[300px] rotate-[-7deg] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
      <img
        src={images[currentIndex]}
        alt="Premium Essentials"
        className="absolute inset-0 h-full w-full object-cover transition-all duration-700"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-white/10" />

      <div className="relative z-10 flex h-full items-end justify-center">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-300">
            Premium
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-white">
            Essentials
          </h2>
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition hover:bg-black/70"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition hover:bg-black/70"
      >
        <ChevronRight size={20} />
      </button>

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all ${
              currentIndex === index
                ? "w-6 bg-white"
                : "w-2 bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default PremiumSlider;