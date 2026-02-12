import { motion } from "framer-motion";
import ownerImage from "@/assets/owner-portrait.jpg";

const Biography = () => {
  return (
    <section id="sobre" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={ownerImage}
                alt="Fundadora da ÉLAN"
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-coral rounded-2xl -z-10 hidden md:block" />
            <div className="absolute -top-6 -left-6 w-20 h-20 border-4 border-primary rounded-2xl -z-10 hidden md:block" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary mb-3">
              Nossa História
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Quem está por trás da{" "}
              <span className="text-gradient-coral">ÉLAN</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">Marina Oliveira</strong> sempre soube que moda era mais do que roupas — era sobre como você se sente ao vestir cada peça. Com mais de 10 anos de experiência no mercado fashion, ela fundou a ÉLAN em 2019 com uma missão clara: democratizar o estilo.
              </p>
              <p>
                Formada em Design de Moda e com passagens por ateliês em Milão e Paris, Marina traz para cada coleção um olhar único que combina elegância europeia com a vibração e a diversidade brasileira.
              </p>
              <p>
                Hoje, a ÉLAN é referência em moda feminina contemporânea, vestindo mulheres de todo o Brasil que buscam conforto, qualidade e tendências acessíveis.
              </p>
            </div>
            <div className="flex gap-10 mt-8 pt-8 border-t border-border">
              <div>
                <p className="font-display text-3xl font-bold text-gradient-coral">5+</p>
                <p className="text-sm text-muted-foreground mt-1">Anos de história</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-gradient-coral">15k+</p>
                <p className="text-sm text-muted-foreground mt-1">Clientes felizes</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-gradient-coral">200+</p>
                <p className="text-sm text-muted-foreground mt-1">Peças exclusivas</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Biography;
