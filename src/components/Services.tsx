import { useEffect, useRef, useState } from "react";

const services = [
  {
    icon: "💅",
    title: "Manicure",
    description:
      "Cuidado completo para suas unhas naturais com técnicas profissionais, deixando-as saudáveis e belíssimas.",
  },
  {
    icon: "✨",
    title: "Unhas em Gel",
    description:
      "Alongamento e fortalecimento com gel de última geração, durabilidade de até 4 semanas com acabamento perfeito.",
  },
  {
    icon: "🎨",
    title: "Nail Art",
    description:
      "Designs exclusivos e personalizados, desde minimalista até decorações elaboradas para ocasiões especiais.",
  },
  {
    icon: "💎",
    title: "Aplicação de Pedrarias",
    description:
      "Adicione glamour às suas unhas com cristais, strass e pedrarias de alta qualidade aplicados com precisão.",
  },
  {
    icon: "🌸",
    title: "Spa das Mãos",
    description:
      "Tratamento relaxante e hidratante completo, incluindo esfoliação, massagem e hidratação profunda.",
  },
  {
    icon: "👰",
    title: "Unhas para Noivas",
    description:
      "Pacote especial para o dia mais importante, com design personalizado e produtos de longa duração.",
  },
];

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="servicos"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30"
    >
      <div className="container mx-auto max-w-6xl">
        <h2
          className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 text-secondary transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Nossos Serviços
          <span className="block w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group bg-card rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all duration-500 hover-lift ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>

              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold mb-3 text-secondary">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
