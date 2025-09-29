import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Github, Linkedin, MapPin } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const PortfolioContacts = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const contactInfo = [
    { icon: Mail, label: "Email", value: "artur.rafaelovich@gmail.com" },
    { icon: Phone, label: "Телефон", value: "+7 (988) 147-06-70" },
    { icon: Github, label: "GitHub", value: "github.com/arturrafaelovich" },
    { icon: Linkedin, label: "TG", value: "@artur_ex" },
    { icon: MapPin, label: "Локация", value: "Сочи, Россия" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Сообщение отправлено! Я свяжусь с вами в ближайшее время.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contacts" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-primary">
          Свяжитесь со мной
        </h2>

        <div className="flex justify-center ">
          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground mb-8">Контактная информация</h3>

            {contactInfo.map((contact, index) => (
              <Card key={index} className="bg-card/10 backdrop-blur-xl border-primary/20 hover:border-primary/40 transition-all duration-300">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="p-3 bg-primary/20 rounded-lg">
                    <contact.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{contact.label}</h4>
                    <p className="text-muted-foreground">{contact.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};