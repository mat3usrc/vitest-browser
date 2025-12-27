import { Carousel } from "./_components/Carousel";
import { ProductCard } from "./_components/ProductCard";

const SLIDES = ["Slide 1", "Slide 2", "Slide 3", "Slide 4"];

export default function Home() {
  return (
    <div className="flex items-center justify-center h-full font-sans">
      <main>
        <Carousel slides={SLIDES} />
      </main>
    </div>
  );
}
