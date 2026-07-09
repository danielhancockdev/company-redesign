"use client";

import useEmblaCarousel from "embla-carousel-react";

const slides = [
  {
    title: "Devore Fidelty",
    subtitle: "Speakers with that little extra something.",
    image: "/images/carousel/devorecaro.PNG",
  },
  {
    title: "Gold Note PH-5.2",
    subtitle: "Next-generation phono stage from Italy",
    image: "/images/carousel/goldnotecaro.PNG",
  },
  {
    title: "Headphone Collection",
    subtitle: "From studio precision to everyday listening—find your perfect headphones.",
    image: "/images/carousel/headphonescaro.jpg",
  },
];

export default function HeroCarousel() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  return (
    <div className="overflow-hidden rounded-xl" ref={emblaRef}>
      <div className="flex">
        {slides.map((slide, index) => (
          <div
            key={index}
            className="relative flex-[0_0_100%] h-[600px]"
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/50" />

            <div className="absolute inset-0 flex flex-col justify-center px-16 text-white">
              <h1 className="text-6xl font-bold">{slide.title}</h1>
              <p className="mt-4 text-xl">{slide.subtitle}</p>

              <button className="mt-8 w-fit rounded bg-amber-500 px-6 py-3 font-semibold hover:bg-amber-600">
                Shop Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}