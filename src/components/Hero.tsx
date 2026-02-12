import { motion } from "framer-motion";
import { ArrowRight, Truck, CreditCard, Percent } from "lucide-react";
import heroImage from "@/assets/hero-fashion.jpg";

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden">
      {/* Background gradient shape */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-hero clip-hero -z-10 hidden md:block" />

      <div className="container mx-auto px-6 pt-40 pb-20 md:pt-48 md:pb-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary mb-4">
              Moda Feminina | Tendências 2025
            </p>
            <div className="w-20 h-1 bg-primary mb-8" />
            <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground leading-[1.1] mb-6">
              Vista-se com{" "}
              <span className="text-gradient-coral">confiança</span> e com{" "}
              <span className="font-extrabold italic">estilo!</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mb-10">
              Peças exclusivas que combinam conforto, elegância e as últimas tendências da moda feminina.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#colecoes"
                className="inline-flex items-center gap-2 bg-gradient-coral text-primary-foreground px-8 py-4 rounded-full font-semibold text-sm uppercase tracking-wide hover:opacity-90 transition-opacity shadow-lg"
              >
                Ver Coleções <ArrowRight size={18} />
              </a>
              <a
                href="#lancamentos"
                className="inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-4 rounded-full font-semibold text-sm uppercase tracking-wide hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Lançamentos
              </a>
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-3 mt-12">
              <div className="flex items-center gap-2 bg-coral-light text-coral-dark px-4 py-2.5 rounded-xl text-xs font-semibold">
                <Truck size={16} /> Enviamos para todo o Brasil
              </div>
              <div className="flex items-center gap-2 bg-coral-light text-coral-dark px-4 py-2.5 rounded-xl text-xs font-semibold">
                <CreditCard size={16} /> Parcele em até 6x
              </div>
              <div className="flex items-center gap-2 bg-coral-light text-coral-dark px-4 py-2.5 rounded-xl text-xs font-semibold">
                <Percent size={16} /> 10% OFF no PIX
              </div>
            </div>
          </motion.div>

          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Modelos vestindo as últimas tendências da moda"
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
              {/* Floating CTA */}
              <div className="absolute bottom-6 right-6 bg-background/90 backdrop-blur-md rounded-2xl p-5 shadow-xl max-w-[240px]">
                <p className="font-display text-lg font-bold text-foreground mb-1">
                  Garanta já o seu antes que acabe!
                </p>
                <p className="text-xs text-muted-foreground">
                  Nova coleção Verão 2025
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .clip-hero {
          clip-path: ellipse(80% 100% at 80% 50%);
        }
      `}</style>
    </section>
  );
};

export default Hero;
