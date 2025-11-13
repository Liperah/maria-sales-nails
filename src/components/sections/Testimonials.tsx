import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Maria Silva",
    initials: "MS",
    text: "Simplesmente perfeito! Minhas unhas nunca ficaram tão lindas. A atenção aos detalhes e o cuidado com a saúde das unhas é impressionante. Super recomendo!",
    rating: 5,
  },
  {
    name: "Ana Paula",
    initials: "AP",
    text: "Atendimento impecável e resultado maravilhoso! A equipe é super profissional e o ambiente é muito aconchegante. Virei cliente fiel!",
    rating: 5,
  },
  {
    name: "Juliana Costa",
    initials: "JC",
    text: "Melhor experiência que já tive! O trabalho é excepcional e sempre saio de lá me sentindo renovada. Vale cada centavo!",
    rating: 5,
  },
];

const Testimonials = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30"
    >
      <div className="container mx-auto max-w-4xl">
        <h2
          className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 text-secondary transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          O Que Dizem Nossas Clientes
          <span className="block w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </h2>

        <div
          className={`relative bg-card rounded-3xl p-8 sm:p-12 shadow-lg transition-all duration-700 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="absolute -top-6 left-8 text-8xl text-accent font-display leading-none">
            "
          </div>

          <div className="relative z-10 text-center">
            <p className="text-lg sm:text-xl text-muted-foreground italic mb-8 leading-relaxed">
              {currentTestimonial.text}
            </p>

            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold text-xl">
                {currentTestimonial.initials}
              </div>
              <div className="text-left">
                <h4 className="font-semibold text-secondary text-lg">
                  {currentTestimonial.name}
                </h4>
                <div className="flex gap-1">
                  {Array.from({ length: currentTestimonial.rating }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-primary w-8"
                    : "bg-muted-foreground/30"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
