// app/page.tsx
import HeroLanding from "@/components/HeroLanding";
import InspiracionSection from "@/components/InspiracionSection";
import Materials from "@/components/Materials";
import NosotrosSection from "@/components/NosotrosSection";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm"; // Importa aquí
import Favoritos from "@/components/Favoritos";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Page() {
  return (
    <>
      <div className="space-y-10">
        <HeroLanding />
        <InspiracionSection />
        <Materials />
        <NosotrosSection />
        <Favoritos />
        <Testimonials />
        <FAQ />
        <ContactForm /> {/* Aquí añadimos la sección de contacto */}
      </div>
      <WhatsAppButton />
    </>
  );
}
