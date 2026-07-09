import Navbar from "@/components/layout/Navbar";
import HeroCarousel from "@/components/home/HeroCarousel";
import StoreInfo from "@/components/home/StoreInfo";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0F1115] pt-20">
        <HeroCarousel />
        <StoreInfo />
      </main>

      <Footer />
    </>
  );
}
