/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { useEffect, useState, Fragment } from "react";

interface PortfolioLoaderProps {
  onComplete: () => void;
}

export const PortfolioLoader = ({ onComplete }: PortfolioLoaderProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isAssembling, setIsAssembling] = useState(false);

  const letters = "Artur Rafaelovich".split("");

  useEffect(() => {
    // Start assembly animation after short delay
    const assemblyTimer = setTimeout(() => {
      setIsAssembling(true);
    }, 300);

    // Complete animation after 4 seconds
    const completeTimer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 4000);

    return () => {
      clearTimeout(assemblyTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-portfolio-black">
      <div className="relative">
        <div className="flex flex-wrap justify-center gap-1 max-w-4xl">
          {letters.map((letter, index) => {
            const isSpace = letter === " ";
            return (
              <Fragment key={index}>
                <span
                  className={`
                    inline-block text-6xl md:text-8xl font-bold text-transparent
                    stroke-portfolio-red stroke-2 select-none
                    ${isAssembling ? 'animate-fragment-assemble' : 'opacity-0'}
                    ${isAssembling && index > 14 ? 'animate-float-gentle' : ''}
                  `}
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    '--random-x': `${(Math.random() - 0.5) * 400}px`,
                    '--random-y': `${(Math.random() - 0.5) * 400}px`,
                    '--random-rotation': `${(Math.random() - 0.5) * 720}deg`,
                    textStroke: '3px hsl(var(--portfolio-red))',
                    WebkitTextStroke: '3px hsl(var(--portfolio-red))',
                    filter: isAssembling && index > 14 ? 'drop-shadow(0 0 20px hsl(var(--portfolio-red) / 0.7))' : 'none',
                  } as React.CSSProperties}
                >
                  {isSpace ? "\u00A0" : letter}
                </span>
                {isSpace && <div className="w-full block md:hidden" aria-hidden="true" />}
              </Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
