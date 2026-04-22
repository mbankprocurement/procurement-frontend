import { useState, Suspense, lazy } from "react";
import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { TenderCarousel } from "./components/TenderCarousel";
import { Footer } from "./components/Footer";
import { Container } from "@/components/ui/container";

const TenderModal = lazy(() => import("./components/TenderModal"));

function HomePage() {
  const [selectedTender, setSelectedTender] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="grid h-full min-h-screen grid-rows-[auto_auto_1fr_auto] overflow-x-hidden lg:grid-rows-[auto_5fr_auto_auto]">
      <Navigation />
      <HeroSection />
      <section className="py-6">
        <Container>
          <TenderCarousel
            onTenderSelect={(tender) => {
              setSelectedTender(tender);
              setIsModalOpen(true);
            }}
          />
        </Container>
      </section>
      <Footer />

      {isModalOpen && (
        <Suspense fallback={null}>
          <TenderModal
            data={selectedTender}
            setIsModalOpen={setIsModalOpen}
            isModalOpen={isModalOpen}
          />
        </Suspense>
      )}
    </main>
  );
}

export { HomePage as Component };
