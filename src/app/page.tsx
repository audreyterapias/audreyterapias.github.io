import AtendimentoSection from "@/components/AtendimentoSection";
import BeneficiosSection from "@/components/BeneficiosSection";
import ContatoSection from "@/components/ContatoSection";
import DepoimentosSection from "@/components/DepoimentosSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import SobreSection from "@/components/SobreSection";
import TecnicaSection from "@/components/TecnicaSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <HeroSection />
        <SobreSection />
        <TecnicaSection />
        <BeneficiosSection />
        <AtendimentoSection />
        <DepoimentosSection />
        <FaqSection />
        <ContatoSection />
      </main>
      <Footer />
    </>
  );
}
