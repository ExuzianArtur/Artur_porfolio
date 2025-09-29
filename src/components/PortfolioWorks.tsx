import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

export const PortfolioWorks = () => {
  const projects = [
    {
      title: "Многостраничный сайт визитка",
      description: "Многостраничный сайт визитка юридической фирмы 'Много функциональный правовой центр'",
      tech: ["HTML", "SCSS", "JS", ],
      image: "/public/pravo-zakon.ru_.png",
    },
    {
      title: "Interactive Portfolio",
      description: "Портфолио с трехмерными элементами, particle системами и продвинутыми анимациями на WebGL.",
      tech: ["Vanilla JS", "WebGL", "GSAP", "Blender"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=200&fit=crop&crop=entropy&auto=format",
    },
    {
      title: "Mobile Banking App",
      description: "PWA банковское приложение с биометрической аутентификацией и real-time транзакциями.",
      tech: ["Vue.js", "PWA", "WebAuthn", "Socket.io"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=entropy&auto=format",
    },
    {
      title: "Analytics Dashboard",
      description: "Интерактивная панель аналитики с real-time визуализацией данных и продвинутыми фильтрами.",
      tech: ["React", "D3.js", "Python", "FastAPI"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=entropy&auto=format",
    },
  ];

  return (
    <section id="works" className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-primary">
          Мои работы
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group bg-card/10 backdrop-blur-xl border-primary/20 hover:border-primary/40 transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_40px_hsl(var(--portfolio-red)/0.3)]"
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs bg-primary/20 text-primary rounded-full border border-primary/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href="https://pravo-zakon.ru/"
                    target="_blank"
                    className="bg-primary rounded-lg p-2 hover:bg-primary/90  hover:text-black text-white flex items-center gap-2"
                  >
                    <ExternalLink size={16} />
                    Посмотреть
                  </a>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-primary/40 text-primary hover:bg-primary hover:text-white flex items-center gap-2"
                  >
                    <Github size={16} />
                    GitHub
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};