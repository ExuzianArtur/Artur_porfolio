/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from "react";
import { Mail, Phone, Github, Send, MapPin } from "lucide-react";

// Mock components to replace aliased imports from a UI library that cannot be resolved in this environment.
// This fixes the "Failed to resolve module specifier" error.
const Card = (props: React.HTMLAttributes<HTMLDivElement>) => (
  <div {...props} />
);

const CardContent = (props: React.HTMLAttributes<HTMLDivElement>) => (
  <div {...props} />
);


export const PortfolioContacts = () => {
  const contactInfo = [
    { icon: Mail, label: "Email", value: "artur_exuzian@mail.ru", href: "mailto:artur_exuzian@mail.ru" },
    { icon: Phone, label: "Телефон", value: "+7 (988) 147-06-70", href: "tel:+79881470670" },
    { icon: Github, label: "GitHub", value: "github.com/ExuzianArtur", href: "https://github.com/ExuzianArtur" },
    { icon: Send, label: "TG", value: "@artur_ex", href: "https://t.me/artur_ex" },
    { icon: MapPin, label: "Локация", value: "Сочи, Россия" },
  ];

  return (
    <section id="contacts" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-primary">
          Свяжитесь со мной
        </h2>

        <div className="flex justify-center ">
          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Контактная информация</h3>

            {contactInfo.map((contact, index) => (
              <Card key={index} className="bg-card/10 backdrop-blur-xl border-primary/20 hover:border-primary/40 transition-all duration-300 contact-card">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="p-3 bg-primary/20 rounded-lg icon-animated">
                    <contact.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{contact.label}</h4>
                    {contact.href ? (
                        <a 
                            href={contact.href} 
                            target={contact.href.startsWith('http') ? '_blank' : undefined} 
                            rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-muted-foreground hover:text-primary transition-colors duration-300"
                        >
                            {contact.value}
                        </a>
                    ) : (
                        <p className="text-muted-foreground">{contact.value}</p>
                    )}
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
