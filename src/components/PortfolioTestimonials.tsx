import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export const PortfolioTestimonials = () => {
  const testimonials = [
    {
      name: "Михаил Петров",
      position: "CEO, TechStart",
      text: "Артур создал невероятный интерактивный сайт для нашей компании. 3D элементы и анимации просто поражают! Конверсия увеличилась на 40%.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face&auto=format",
    },
    {
      name: "Елена Смирнова",
      position: "Product Manager, Digital Agency",
      text: "Профессионализм на высшем уровне! Артур не только реализовал все наши идеи, но и предложил улучшения, о которых мы не думали.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face&auto=format",
    },
    {
      name: "Алексей Козлов",
      position: "Founder, StartupLab",
      text: "Работать с Артуром - одно удовольствие. Всегда на связи, соблюдает дедлайны и создает действительно инновационные решения.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face&auto=format",
    },
    {
      name: "Анна Волкова",
      position: "Marketing Director, Innovation Hub",
      text: "Благодаря Артуру наш лендинг стал настоящим произведением искусства. Клиенты в восторге от интерактивных элементов!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face&auto=format",
    },
    {
      name: "Дмитрий Новиков",
      position: "CTO, WebSolutions",
      text: "Отличное понимание современных технологий и трендов. Артур всегда предлагает оптимальные решения для любых задач.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face&auto=format",
    },
    {
      name: "София Петрова",
      position: "UI/UX Designer, CreativeStudio",
      text: "Идеальное воплощение дизайна в код! Артур понимает тонкости пользовательского опыта и создает по-настоящему удобные интерфейсы.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face&auto=format",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-primary">
          Отзывы клиентов
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="group bg-card/10 backdrop-blur-xl border-primary/20 hover:border-primary/40 transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_40px_hsl(var(--portfolio-red)/0.2)]"
            >
              <CardContent className="p-6">
                {/* Rating Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                
                {/* Testimonial Text */}
                <p className="text-muted-foreground mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                
                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary/30"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.position}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};