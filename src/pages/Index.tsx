import { useState } from "react";
import { PortfolioLoader } from "@/components/PortfolioLoader";
import PortfolioHeader from "@/components/PortfolioHeader";
import { PortfolioHero } from "@/components/PortfolioHero";
import { PortfolioAbout } from "@/components/PortfolioAbout";
import { PortfolioExperience } from "@/components/PortfolioExperience";
import { PortfolioWorks } from "@/components/PortfolioWorks";
import { PortfolioSkills } from "@/components/PortfolioSkills";
import { PortfolioHobbies } from "@/components/PortfolioHobbies";
import { PortfolioTestimonials } from "@/components/PortfolioTestimonials";
import { PortfolioContacts } from "@/components/PortfolioContacts";
import PortfolioCalculator from "@/components/PortfolioCalculator";
import { ScrollToTop } from "@/components/ScrollToTop";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {isLoading && <PortfolioLoader onComplete={handleLoadingComplete} />}
      
      {!isLoading && (
        <>
          <PortfolioHeader />
          <main>
            <PortfolioHero />
            <PortfolioAbout />
            <PortfolioExperience />
            <PortfolioWorks />
            <PortfolioSkills />
            <PortfolioHobbies />
            <PortfolioTestimonials />
            <PortfolioCalculator />
            <PortfolioContacts />
          </main>
          
          <footer className="bg-black border-t border-primary/20 py-8">
            <div className="container mx-auto px-6 text-center">
              <div className="flex justify-center gap-6 mb-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">💻</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">💼</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">🐦</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">🎨</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">✈️</a>
              </div>
              <p className="text-muted-foreground">
                &copy; 2024 Artur Rafaelovich. Все права защищены.
              </p>
            </div>
          </footer>
          <ScrollToTop />
        </>
      )}
    </div>
  );
};

export default Index;
