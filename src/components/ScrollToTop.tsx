import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";

export const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`
        fixed bottom-8 right-8 z-50 
        w-12 h-12 rounded-full
        bg-primary/90 hover:bg-primary
        border border-primary/30 hover:border-primary
        text-white
        backdrop-blur-sm
        shadow-lg hover:shadow-red
        transition-all duration-300 ease-out
        transform hover:scale-110
        group
        ${isVisible 
          ? "opacity-100 translate-y-0 pointer-events-auto" 
          : "opacity-0 translate-y-4 pointer-events-none"
        }
      `}
      style={{
        background: `linear-gradient(135deg, 
          hsl(var(--portfolio-red) / 0.9), 
          hsl(var(--portfolio-red) / 0.7)
        )`,
        boxShadow: `
          0 4px 20px hsl(var(--portfolio-red) / 0.3),
          inset 0 1px 0 hsl(var(--portfolio-white) / 0.2)
        `,
      }}
      aria-label="Scroll to top"
    >
      <ChevronUp 
        size={20} 
        className="mx-auto transition-transform duration-200 group-hover:-translate-y-0.5" 
      />
    </button>
  );
};