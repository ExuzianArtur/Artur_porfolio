import { Card, CardContent } from "@/components/ui/card";
import { Camera, Gamepad2, Music, Plane, Palette, Code2 } from "lucide-react";

export const PortfolioHobbies = () => {
  const hobbies = [
    {
      icon: Code2,
      title: "Open Source",
      description: "Участвую в проектах с открытым исходным кодом, создаю полезные библиотеки для сообщества разработчиков.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Camera,
      title: "Фотография",
      description: "Увлекаюсь городской и портретной фотографией, изучаю композицию и работу со светом.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Gamepad2,
      title: "Game Development",
      description: "Создаю инди-игры в свободное время, экспериментирую с WebGL и игровой механикой.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Music,
      title: "Музыка",
      description: "Играю на гитаре и создаю электронную музыку, интересуюсь Web Audio API для музыкальных приложений.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Plane,
      title: "Путешествия",
      description: "Люблю исследовать новые места, изучать культуры и черпать вдохновение для креативных проектов.",
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: Palette,
      title: "3D Искусство",
      description: "Создаю 3D модели и анимации в Blender, изучаю принципы дизайна и композиции.",
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section id="hobbies" className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-primary">
          Хобби и увлечения
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {hobbies.map((hobby, index) => (
            <Card 
              key={index}
              className="group bg-card/10 backdrop-blur-xl border-primary/20 hover:border-primary/40 transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_40px_hsl(var(--portfolio-red)/0.2)] cursor-pointer"
            >
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${hobby.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <hobby.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {hobby.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {hobby.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};