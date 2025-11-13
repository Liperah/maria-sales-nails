import { useEffect, useRef, useState } from "react";
import salonImage from "@/assets/salon-interior.jpg";

const About = () => {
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
      id="sobre"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-6xl">
        <h2
          className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 text-secondary transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Sobre Nós
          <span className="block w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </h2>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg hover-lift group">
              <img
                src={salonImage}
                alt="Bella Unhas Studio Interior"
                className="w-full h-full object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
          </div>

          <div
            className={`space-y-6 transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-secondary">
              Excelência em Design de Unhas
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Com mais de 10 anos de experiência, o Bella Unhas é referência em
              cuidados e design de unhas na região. Nossa missão é realçar a
              beleza natural de cada cliente através de técnicas modernas e
              personalizadas.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Utilizamos apenas produtos de primeira linha, garantindo não
              apenas beleza, mas também saúde para suas unhas. Nossa equipe é
              constantemente atualizada com as últimas tendências e técnicas do
              mercado.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Venha nos conhecer e descubra por que somos a escolha preferida de
              quem busca qualidade, sofisticação e atendimento personalizado.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center p-4 bg-card rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-primary">10+</div>
                <div className="text-sm text-muted-foreground">Anos</div>
              </div>
              <div className="text-center p-4 bg-card rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-primary">5000+</div>
                <div className="text-sm text-muted-foreground">Clientes</div>
              </div>
              <div className="text-center p-4 bg-card rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Satisfação</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
