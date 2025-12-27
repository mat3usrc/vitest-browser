"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";

interface CarouselProps {
  slides: ReactNode[];
  loop?: boolean;
}

export function Carousel({ slides, loop = true }: CarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    function onSelect() {
      if (!emblaApi) return;
      setSelectedIndex(emblaApi.selectedScrollSnap());
    }
    emblaApi?.on("select", onSelect);
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div data-testid="carousel" className="max-w-md mx-auto">
      <div className="embla overflow-hidden">
        <div className="embla__viewport" ref={emblaRef}>
          <div className="embla__container flex">
            {slides.map((slide, index) => (
              <div
                key={index}
                className="embla__slide flex-[0_0_100%] min-w-0 px-2"
              >
                <div
                  className="h-[300px] rounded-2xl flex items-center justify-center text-2xl font-bold text-slate-800 shadow-2xl"
                  style={{
                    backgroundColor: `hsl(${200 + index * 30}, 70%, 85%)`,
                  }}
                >
                  {slide}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-3 justify-center mt-5 items-center">
        <button
          onClick={scrollPrev}
          className="w-11 h-11 rounded-full bg-slate-500 text-white flex items-center justify-center text-lg font-medium shadow-lg hover:bg-slate-600 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
          aria-label="Anterior"
        >
          ←
        </button>

        <div className="text-sm text-slate-500 font-medium min-w-[60px] text-center">
          {selectedIndex + 1} / {slides.length}
        </div>

        <button
          onClick={scrollNext}
          className="w-11 h-11 rounded-full bg-sky-500 text-white flex items-center justify-center text-lg font-medium shadow-lg hover:bg-sky-600 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
          aria-label="Próximo"
        >
          →
        </button>
      </div>
    </div>
  );
}
