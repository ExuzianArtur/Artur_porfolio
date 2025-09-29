import { Card, CardContent } from "@/components/ui/card";

export const PortfolioExperience = () => {
  const experiences = [
    {
      period: "2022 - Настоящее время",
      title: " Frontend Developer",
      company: "Mu Company)",
      description: "Фриланс",
      isLeft: true,
    },
    {
      period: "2021 - 2022",
      title: "Frontend Developer",
      company: "Digital Solutions",
      description: "Разработка корпоративных веб-приложений, оптимизация производительности, внедрение современных практик разработки.",
      isLeft: false,
    },
    {
      period: "2020 - 2021",
      title: " Frontend Developer",
      company: "StartupHub",
      description: "Создание пользовательских интерфейсов для стартапов, изучение современных фреймворков и библиотек.",
      isLeft: true,
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-primary">
          Опыт работы
        </h2>
        
        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-primary/50 to-primary"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className={`relative flex items-center ${
                  exp.isLeft ? 'justify-start' : 'justify-end'
                }`}
              >
                {/* Timeline Marker */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary rounded-full border-4 border-background z-0 shadow-[0_0_20px_hsl(var(--portfolio-red)/0.5)]"></div>
                
                {/* Content Card */}
                <Card 
                  className={`w-full md:w-5/12 bg-card/10 backdrop-blur-xl border-primary/20 hover:border-primary/40 transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_40px_hsl(var(--portfolio-red)/0.2)] ${
                    exp.isLeft ? 'md:mr-auto md:ml-0' : 'md:ml-auto md:mr-0'
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="text-primary font-semibold mb-2">
                      {exp.period}
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {exp.title}
                    </h3>
                    
                    <div className="text-primary/80 font-medium mb-3">
                      {exp.company}
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};