import { Container } from "@/components/layout/Container";
import { ContactoSection } from "@/components/sections/Contacto/ContactoSection";
import { MapaCampus } from "@/components/features/Contacto/MapaCampus";

export default function ContactoPage() {
  return (
    <main className="bg-white py-12 lg:py-16">
      <Container className="max-w-7xl">
        <ContactoSection />
        <MapaCampus />
      </Container>
    </main>
  );
}
