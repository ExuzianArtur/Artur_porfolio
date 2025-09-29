import { Card, CardContent } from "@/components/ui/card";

export const PortfolioAbout = () => {
  const stats = [
    { number: "50+", label: "Проектов" },
    { number: "3+", label: "Года опыта" },
    { number: "25+", label: "Довольных клиентов" },
    { number: "15+", label: "Технологий" },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-primary">
          О разработчике
        </h2>
        
        <Card className="max-w-4xl mx-auto bg-card/10 backdrop-blur-xl border-primary/20 shadow-2xl">
          <CardContent className="p-8 md:p-12">
            <div className="space-y-6 text-lg md:text-xl text-center text-foreground/90 leading-relaxed">
              <p>
                Привет! Меня зовут <span className="text-primary font-semibold">Артур Рафаелович</span>, 
                я Frontend разработчик с опытом работы более 3 лет. Специализируюсь на создании 
                современных, интерактивных веб-приложений с использованием передовых технологий и 3D элементов.
              </p>
              
              <p>
                Моя страсть - превращать креативные идеи в функциональные, красивые и производительные 
                веб-решения. Я постоянно изучаю новые технологии и подходы, чтобы создавать уникальные 
                пользовательские интерфейсы, которые не только впечатляют, но и решают реальные бизнес-задачи.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className="text-center p-4 rounded-lg bg-primary/5 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105"
                >
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};