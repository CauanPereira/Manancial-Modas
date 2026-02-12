import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import collection1 from "@/assets/collection-1.jpg";
import collection2 from "@/assets/collection-2.jpg";
import collection3 from "@/assets/collection-3.jpg";
import collection4 from "@/assets/collection-4.jpg";

const products = [
  {
    name: "Vestido Floral Verão",
    price: "R$ 189,90",
    oldPrice: "R$ 249,90",
    image: collection1,
    tag: "Novo",
    rating: 4.8,
  },
  {
    name: "Vestido Midi Elegance",
    price: "R$ 259,90",
    oldPrice: null,
    image: collection2,
    tag: "Bestseller",
    rating: 4.9,
  },
  {
    name: "Blazer Oversized Chic",
    price: "R$ 319,90",
    oldPrice: "R$ 399,90",
    image: collection3,
    tag: "20% OFF",
    rating: 4.7,
  },
  {
    name: "Conjunto Tropical",
    price: "R$ 219,90",
    oldPrice: null,
    image: collection4,
    tag: "Novo",
    rating: 4.6,
  },
];

const NewArrivals = () => {
  return (
    <section id="lancamentos" className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-14"
        >
          <div>
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary mb-3">
              Recém Chegados
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Lançamentos
            </h2>
          </div>
          <a
            href="#"
            className="text-primary font-semibold text-sm uppercase tracking-wide hover:underline mt-4 md:mt-0"
          >
            Ver todos →
          </a>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] mb-4 bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Tag */}
                <span className="absolute top-3 left-3 bg-gradient-coral text-primary-foreground text-[11px] font-bold px-3 py-1 rounded-full uppercase">
                  {product.tag}
                </span>
                {/* Quick actions */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-9 h-9 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground hover:text-primary transition-colors shadow-md">
                    <Heart size={16} />
                  </button>
                  <button className="w-9 h-9 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground hover:text-primary transition-colors shadow-md">
                    <ShoppingBag size={16} />
                  </button>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <Star size={12} className="fill-gold text-gold" />
                  <span className="text-xs font-medium text-muted-foreground">{product.rating}</span>
                </div>
                <h3 className="font-medium text-foreground text-sm mb-1 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-foreground text-sm">{product.price}</span>
                  {product.oldPrice && (
                    <span className="text-muted-foreground text-xs line-through">{product.oldPrice}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
