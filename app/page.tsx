import Navbar from "@/components/layout/Navbar";
import HeroCarousel from "@/components/home/HeroCarousel";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0F1115] pt-20">
        <HeroCarousel />
      </main>
    </>
  );
}
