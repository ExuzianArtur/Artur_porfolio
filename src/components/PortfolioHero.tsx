/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

// Constants for intro animation
const FADE_OUT_START_DELAY = 2000; // ms to wait before starting name fade out
const LETTER_FADEOUT_DELAY = 50; // ms per letter
const FIRST_NAME_LETTERS = "Artur".split('');
const LAST_NAME_LETTERS = "Rafaelovich".split('');
const TOTAL_LETTERS = FIRST_NAME_LETTERS.length + LAST_NAME_LETTERS.length;
const TOTAL_FADEOUT_DURATION = (TOTAL_LETTERS * LETTER_FADEOUT_DELAY) + 500; // Total time for fade out + buffer

// Constants for typing animation
const SUBTITLES = ['Frontend Developer', '3D Enthusiast', 'Creative Coder'];
const TYPING_SPEED = 100;
const DELETING_SPEED = 50;
const PAUSE_DURATION = 1500;


export const PortfolioHero = () => {
  // Animation state: 'intro', 'fadeOutName', 'showContent'
  const [animationStep, setAnimationStep] = useState('intro');

  // State for typing animation
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const [displayedSubtitle, setDisplayedSubtitle] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    // Timer to start fading out the name
    const fadeOutTimer = setTimeout(() => {
      setAnimationStep('fadeOutName');
    }, FADE_OUT_START_DELAY);

    // Timer to show the main content after the name has faded out
    const showContentTimer = setTimeout(() => {
      setAnimationStep('showContent');
    }, FADE_OUT_START_DELAY + TOTAL_FADEOUT_DURATION);

    // Cleanup timers on component unmount
    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(showContentTimer);
    };
  }, []);

  // Typing animation effect
  useEffect(() => {
    if (animationStep !== 'showContent') return;

    const handleTyping = () => {
      const currentSubtitle = SUBTITLES[subtitleIndex];
      if (isDeleting) {
        setDisplayedSubtitle(prev => prev.substring(0, prev.length - 1));
      } else {
        setDisplayedSubtitle(prev => currentSubtitle.substring(0, prev.length + 1));
      }
    };

    const typingTimeout = setTimeout(handleTyping, isDeleting ? DELETING_SPEED : TYPING_SPEED);
    
    const currentSubtitle = SUBTITLES[subtitleIndex];
    if (!isDeleting && displayedSubtitle === currentSubtitle) {
      // Pause at end of word, then start deleting
      clearTimeout(typingTimeout);
      setTimeout(() => setIsDeleting(true), PAUSE_DURATION);
    } else if (isDeleting && displayedSubtitle === '') {
      // Finished deleting, move to next word
      clearTimeout(typingTimeout);
      setIsDeleting(false);
      setSubtitleIndex(prev => (prev + 1) % SUBTITLES.length);
    }

    return () => clearTimeout(typingTimeout);
  }, [animationStep, subtitleIndex, displayedSubtitle, isDeleting]);


  // Helper function to calculate styles for each letter
  const getLetterStyle = (index, isLastName = false) => {
    const totalIndex = isLastName ? FIRST_NAME_LETTERS.length + index : index;
    const style = {
      transition: 'opacity 0.4s ease-out',
      transitionDelay: animationStep === 'fadeOutName' 
        ? `${(TOTAL_LETTERS - 1 - totalIndex) * LETTER_FADEOUT_DELAY}ms` 
        : '0ms',
      animationDelay: `${totalIndex * 0.1}s`
    };
    return style;
  };

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 animate-pulse"></div>
      
      <div className="relative transition-all duration-1000 w-full text-center px-4">
        {animationStep !== 'showContent' ? (
          // Large animated name (visible during intro and fadeOut)
          <div className="transition-opacity duration-500" aria-hidden={animationStep === 'showContent'}>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 perspective-1000">
              <div className="text-red-600">
                {FIRST_NAME_LETTERS.map((letter, index) => (
                  <span
                    key={`first-${index}`}
                    className={`inline-block transition-opacity ${animationStep === 'intro' ? 'animate-float-gentle' : ''} ${animationStep === 'fadeOutName' ? 'opacity-0' : 'opacity-100'}`}
                    style={getLetterStyle(index, false)}
                  >
                    {letter}
                  </span>
                ))}
              </div>
              <div className="text-red-600">
                {LAST_NAME_LETTERS.map((letter, index) => (
                  <span
                    key={`last-${index}`}
                    className={`inline-block transition-opacity ${animationStep === 'intro' ? 'animate-float-gentle' : ''} ${animationStep === 'fadeOutName' ? 'opacity-0' : 'opacity-100'}`}
                    style={getLetterStyle(index, true)}
                  >
                    {letter}
                  </span>
                ))}
              </div>
            </h1>
          </div>
        ) : (
          // Main content with photo (fades in)
          <div className="flex flex-col  items-center justify-center animate-fade-in-up">
            <div className="w-36 h-36 md:w-96 md:h-96 rounded-full mb-6 bg-gradient-to-br from-gray-600 to-gray-800 border-4 border-primary/50 shadow-lg shadow-primary">
              { <img src="/public/my_photo.jpeg" alt="Artur Rafaelovich" className="w-full h-full object-cover rounded-full" /> }
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
              Artur Rafaelovich
            </h2>
            
            <p className="text-xl md:text-2xl text-center text-muted-foreground mb-8 font-light min-h-[2.25rem] md:min-h-[2.5rem]">
              <span>{displayedSubtitle}</span>
              <span className="animate-blink">|</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-white font-semibold px-8 py-4 rounded-full shadow-[0_0_30px_hsl(var(--portfolio-red)/0.3)] hover:shadow-[0_0_40px_hsl(var(--portfolio-red)/0.5)] transition-all duration-300"
                onClick={() => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Посмотреть работы
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full backdrop-blur-sm transition-all duration-300"
                onClick={() => document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Связаться
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
