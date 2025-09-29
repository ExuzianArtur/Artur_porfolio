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
                <a
                  href="https://github.com/ExuzianArtur"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="GitHub"
                >
                  <svg
                    role="img"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 fill-current"
                  >
                    <title>GitHub</title>
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297 24 5.67 18.627.297 12 .297z" />
                  </svg>
                </a>
                <a
                  href="https://t.me/artur_ex"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Telegram"
                >
                  <svg
                    role="img"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 fill-current"
                  >
                    <title>Telegram</title>
                    <path d="M21.018 3.084 1.74 10.36c-1.41.542-1.402 1.518-.25 1.842l4.75 1.488 11.082-6.94c.542-.33 1.01-.156.594.21L8.25 14.92l-.375 4.882c.486 0 .684-.198.94-.45l2.22-2.15 4.62 3.4c.84.49 1.43.24 1.66-.78L22.25 4.45c.276-1.365-.6-2.01-1.232-1.366Z"/>
                  </svg>
                </a>
                <a
                  href="https://wa.me/79881470670"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="WhatsApp"
                >
                  <svg
                    role="img"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 fill-current"
                  >
                    <title>WhatsApp</title>
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zM12.04 20.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31c-.82-1.31-1.26-2.83-1.26-4.41 0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.7 8.24-8.24 8.24zm4.23-5.43c-.22-.11-1.3-.64-1.5-.71-.2-.07-.35-.11-.5.11-.15.22-.57.71-.7 1.05-.13.11-.25.12-.47.02-.22-.1-.93-.34-1.77-1.09-.65-.58-1.09-1.3-1.22-1.52-.12-.22-.01-.34.1-.45.09-.1.22-.25.33-.38.11-.12.15-.22.22-.36.07-.15.04-.28-.01-.38-.05-.11-.5-1.21-.68-1.65-.18-.44-.37-.38-.5-.38-.13 0-.28-.01-.42-.01s-.38.05-.57.27c-.2.22-.75.74-.75 1.81s.77 2.1.88 2.24c.11.15 1.51 2.3 3.65 3.21.5.21.9.34 1.22.43.5.15.95.13 1.3.08.4-.05 1.3-.53 1.48-1.04.18-.5.18-.93.12-1.04-.05-.1-.2-.15-.42-.27z"/>
                  </svg>
                </a>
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
