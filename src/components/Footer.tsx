import { Instagram, Facebook, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-display text-xl font-bold text-primary mb-4">
              Bella Unhas
            </h3>
            <p className="text-background/80 leading-relaxed">
              Studio de beleza especializado em design de unhas premium, oferecendo
              qualidade e sofisticação em cada detalhe.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">
              Links Rápidos
            </h3>
            <ul className="space-y-2">
              {["Início", "Sobre", "Serviços", "Galeria", "Contato"].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(
                        link.toLowerCase()
                      );
                      if (element) {
                        const offset = 80;
                        const elementPosition =
                          element.getBoundingClientRect().top;
                        const offsetPosition =
                          elementPosition + window.pageYOffset - offset;
                        window.scrollTo({
                          top: offsetPosition,
                          behavior: "smooth",
                        });
                      }
                    }}
                    className="text-background/80 hover:text-primary transition-colors hover:translate-x-1 inline-block"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Contato</h3>
            <ul className="space-y-2 text-background/80">
              <li>Rua das Flores, 123</li>
              <li>Centro - São Paulo/SP</li>
              <li>(11) 98765-4321</li>
              <li>contato@bellaunhas.com.br</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">
              Redes Sociais
            </h3>
            <p className="text-background/80 mb-4">
              Siga-nos para ver nossos trabalhos e promoções exclusivas
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-accent hover:-translate-y-1 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-accent hover:-translate-y-1 transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="mailto:contato@bellaunhas.com.br"
                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-accent hover:-translate-y-1 transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-background/60">
          <p>
            © {currentYear} Bella Unhas. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
