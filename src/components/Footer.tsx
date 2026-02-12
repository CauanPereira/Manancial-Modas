import { motion } from "framer-motion";
import { Instagram, Facebook, Mail, MapPin, Phone, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer id="contato" className="bg-charcoal text-primary-foreground">
      {/* Newsletter */}
      <div className="bg-gradient-coral py-14">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-3">
              Fique por dentro das novidades
            </h3>
            <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">
              Cadastre-se e receba em primeira mão nossas promoções e lançamentos exclusivos.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 px-5 py-3 rounded-full bg-primary-foreground/20 backdrop-blur-sm text-primary-foreground placeholder:text-primary-foreground/60 border border-primary-foreground/30 focus:outline-none focus:border-primary-foreground text-sm"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-primary-foreground text-primary font-semibold rounded-full text-sm uppercase tracking-wide hover:opacity-90 transition-opacity"
              >
                Inscrever
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Footer content */}
      <div className="container mx-auto px-6 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <h4 className="font-display text-2xl font-bold mb-4">
              ÉLAN<span className="text-primary">.</span>
            </h4>
            <p className="text-primary-foreground/60 text-sm leading-relaxed mb-6">
              Moda feminina contemporânea para mulheres que se vestem com confiança e personalidade.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-sm uppercase tracking-wide mb-4">Links Rápidos</h5>
            <ul className="space-y-2.5">
              {["Início", "Coleções", "Lançamentos", "Sobre", "Contato"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm text-primary-foreground/60 hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-sm uppercase tracking-wide mb-4">Categorias</h5>
            <ul className="space-y-2.5">
              {["Vestidos", "Blusas & Tops", "Calças & Saias", "Acessórios", "Outlet"].map((cat) => (
                <li key={cat}>
                  <a href="#" className="text-sm text-primary-foreground/60 hover:text-primary transition-colors">
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-sm uppercase tracking-wide mb-4">Contato</h5>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-primary-foreground/60">
                <MapPin size={16} className="mt-0.5 shrink-0 text-primary" />
                Rua das Flores, 1234, Centro — São Paulo, SP
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/60">
                <Phone size={16} className="shrink-0 text-primary" />
                (11) 99999-0000
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/60">
                <Mail size={16} className="shrink-0 text-primary" />
                contato@elan.com.br
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/40">
            © 2025 ÉLAN. Todos os direitos reservados.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors"
            aria-label="Voltar ao topo"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
