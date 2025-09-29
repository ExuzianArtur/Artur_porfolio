/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
// Fix: Add TypeScript definition for the 'jsx' prop on style elements to resolve a type error with styled-jsx.
declare module 'react' {
  interface StyleHTMLAttributes<T> extends React.HTMLAttributes<T> {
    jsx?: boolean;
  }
}

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

// AR Logo Component
const ARLogo = ({ width = 120, height = 48, className = "" }) => {
  return (
    <div className={`inline-block ${className}`}>
      <svg 
        width={width} 
        height={height} 
        viewBox="0 0 200 80" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#ff0000', stopOpacity: 1}} />
            <stop offset="100%" style={{stopColor: '#cc0000', stopOpacity: 1}} />
          </linearGradient>
          <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{stopColor: '#ff3333', stopOpacity: 1}} />
            <stop offset="100%" style={{stopColor: '#ff0000', stopOpacity: 1}} />
          </linearGradient>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#ffcccc" strokeWidth="0.5" opacity="0.3"/>
          </pattern>
        </defs>
        
        {/* Subtle grid pattern */}
        <rect width="200" height="80" fill="url(#grid)"/>
        
        {/* Background circle for A */}
        <circle cx="30" cy="40" r="25" fill="url(#gradient)" opacity="0.1"/>
        
        {/* Letter A */}
        <path 
          d="M 15 55 L 30 20 L 45 55 M 22 45 L 38 45" 
          stroke="url(#gradient)" 
          strokeWidth="3.5" 
          fill="none" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        
        {/* Letter R */}
        <path 
          d="M 65 55 L 65 20 L 85 20 Q 95 20 95 30 Q 95 40 85 40 L 65 40 M 80 40 L 95 55" 
          stroke="url(#gradient)" 
          strokeWidth="3.5" 
          fill="none" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        
        {/* Code brackets accent */}
        <text 
          x="110" 
          y="30" 
          fontFamily="'Courier New', monospace" 
          fontSize="16" 
          fill="url(#accent)" 
          fontWeight="bold"
        >
          { }
        </text>
        
        {/* Decorative dot */}
        <circle cx="105" cy="45" r="2" fill="url(#accent)"/>
      </svg>
    </div>
  );
};

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [closingStage, setClosingStage] = useState(0); // 0 - не закрывается, 1 - соцсети, 2 - навигация, 3 - кнопка

  const navItems = [
    { name: "О себе", href: "#about" },
    { name: "Работы", href: "#works" },
    { name: "Навыки", href: "#skills" },
    { name: "Отзывы", href: "#testimonials" },
    { name: "Контакты", href: "#contacts" },
    { name: "Калькулятор услуг", href: "#calculator" },
  ];

  const socialItems = [
    { name: 'VK', icon: '🌐', link: '#' },
    { name: 'WhatsApp', icon: '💬', link: '#' },
    { name: 'Telegram', icon: '📱', link: '#' }
  ];

  const toggleMobileMenu = () => {
    if (isMobileMenuOpen) {
      setIsClosing(true);
      setClosingStage(1);

      setTimeout(() => setClosingStage(2), socialItems.length * 150);

      setTimeout(() => setClosingStage(3), (socialItems.length * 150) + (navItems.length * 100));

      setTimeout(() => {
        setIsMobileMenuOpen(false);
        setIsClosing(false);
        setClosingStage(0);
      }, (socialItems.length * 150) + (navItems.length * 100) + 200 + 300);
    } else {
      setIsMobileMenuOpen(true);
    }
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const section = document.querySelector(href);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (isMobileMenuOpen) {
      toggleMobileMenu();
    }
  };
  
  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (isMobileMenuOpen) {
      toggleMobileMenu();
    }
  };

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="bg-black shadow-lg fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Логотип */}
            <div className="flex-shrink-0">
              <a href="#" onClick={handleLogoClick} aria-label="Scroll to top">
                <ARLogo 
                  width={120} 
                  height={48} 
                  className="hover:scale-105 transition-transform duration-200 cursor-pointer"
                />
              </a>
            </div>

            {/* Desktop навигация */}
            <div className="hidden md:flex gap-7 items-center space-x-8">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-white hover:text-primary uppercase py-2 text-sm font-medium transition-colors duration-200 whitespace-nowrap group relative"
                >
                  {item.name}
                  <span className="absolute bottom-1 left-0 w-full h-[2px] bg-primary transform origin-center scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                </a>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className={`text-white hover:text-red-600 p-2 transition-all duration-200 hover:scale-110 transform ${closingStage >= 3 ? 'animate-fade-out-scale' : ''
                  }`}
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div
          className={`md:hidden fixed inset-0 z-40 bg-black transition-opacity duration-500 ease-in-out ${isClosing && closingStage >= 3 ? 'opacity-0' : 'opacity-100'
            }`}
        >
          <div className="relative flex flex-col items-center justify-center h-full">
            {/* Social media links */}
            <div className="absolute left-6 sm:left-12 top-1/2 -translate-y-1/2 flex flex-col space-y-6">
              {socialItems.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  aria-label={social.name}
                  className={`text-white hover:text-red-600 p-2 rounded-full hover:bg-gray-800 transition-all duration-200 transform ${closingStage >= 1
                      ? 'animate-fade-out-left'
                      : (isClosing ? '' : 'animate-fade-in-up')
                    }`}
                  style={{
                    animationDelay: closingStage >= 1
                      ? `${index * 150}ms`
                      : (isClosing ? '0ms' : `${(navItems.length * 150) + (index * 150)}ms`)
                  }}
                >
                  <span className="text-2xl">{social.icon}</span>
                </a>
              ))}
            </div>

            {/* Navigation items */}
            <nav>
              <ul className="space-y-4">
                {navItems.map((item, index) => (
                  <li key={index} className="text-center">
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`inline-block text-2xl font-medium text-white hover:text-red-600 py-3 rounded-lg transition-colors duration-200 transform group relative ${closingStage >= 2
                          ? 'animate-fade-out-right'
                          : (isClosing ? '' : 'animate-fade-in-left')
                        }`}
                      style={{
                        animationDelay: closingStage >= 2
                          ? `${(navItems.length - index - 1) * 100}ms`
                          : (isClosing ? '0ms' : `${index * 150}ms`)
                      }}
                    >
                      {item.name}
                      <span className="absolute bottom-2 left-0 w-full h-[2px] bg-red-600 transform origin-center scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeOutRight {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(20px);
          }
        }

        @keyframes fadeOutLeft {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(-20px);
          }
        }

        @keyframes fadeOutScale {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(0.8);
          }
        }

        .animate-fade-in-left {
          animation: fadeInLeft 0.4s ease-out forwards;
          opacity: 0;
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.4s ease-out forwards;
          opacity: 0;
        }

        .animate-fade-out-right {
          animation: fadeOutRight 0.3s ease-out forwards;
        }

        .animate-fade-out-left {
          animation: fadeOutLeft 0.3s ease-out forwards;
        }

        .animate-fade-out-scale {
          animation: fadeOutScale 0.2s ease-in forwards;
        }
      `}</style>
    </>
  );
};

export default Header;
