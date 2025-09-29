import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";

export const PortfolioSkills = () => {
  const [isVisible, setIsVisible] = useState(false);

  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "JavaScript / TypeScript", level: 95 },
        { name: "React / Next.js", level: 92 },
        { name: "Vue.js / Nuxt.js", level: 88 },
        { name: "CSS / SASS / Tailwind", level: 94 },
      ]
    },
    {
      title: "3D & Animation",
      skills: [
        { name: "Three.js / WebGL", level: 85 },
        { name: "GSAP / Framer Motion", level: 90 },
        { name: "Blender / 3D Modeling", level: 75 },
        { name: "WebXR / AR/VR", level: 80 },
      ]
    },
    {
      title: "Backend & Tools",
      skills: [
        { name: "Node.js / Express", level: 82 },
        { name: "MongoDB / PostgreSQL", level: 78 },
        { name: "Docker / AWS", level: 75 },
        { name: "Git / CI/CD", level: 88 },
      ]
    },
    {
      title: "Emerging Tech",
      skills: [
        { name: "AI/ML Integration", level: 72 },
        { name: "Blockchain / Web3", level: 65 },
        { name: "PWA / Service Workers", level: 85 },
        { name: "Performance Optimization", level: 90 },
      ]
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      });
    });

    const section = document.getElementById('skills');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-primary">
          Навыки и технологии
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <Card 
              key={categoryIndex}
              className="bg-card/10 backdrop-blur-xl border-primary/20 hover:border-primary/40 transition-all duration-500"
            >
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-primary mb-6">
                  {category.title}
                </h3>
                
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-foreground font-medium">
                          {skill.name}
                        </span>
                        <span className="text-primary font-bold">
                          {skill.level}%
                        </span>
                      </div>
                      
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-1000 ease-out"
                          style={{ 
                            width: isVisible ? `${skill.level}%` : '0%',
                            transitionDelay: `${(categoryIndex * 4 + skillIndex) * 0.1}s`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};