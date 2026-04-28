import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    quote: "Com a linha Titan, nossa produtividade subiu 20% já na primeira safra. O equipamento aguenta o trabalho duro sem reclamar.",
    author: "Antônio M.",
    farm: "Fazenda Ipê",
    city: "Carazinho"
  },
  {
    id: 2,
    quote: "A tecnologia GPS integrada me ajudou a economizar insumos. A assistência técnica é nota 10, sempre chega na hora.",
    author: "Joana S.",
    farm: "Sítio das Águas",
    city: "Erechim"
  },
  {
    id: 3,
    quote: "Não troco minha frota AgroSul por nada. É equipamento feito por quem entende o solo do estado.",
    author: "Roberto F.",
    farm: "Agro Rota",
    city: "Cruz Alta"
  }
];

export function Testimonials() {
  const [active, setActive] = useState(0);

  const next = () => setActive((a) => (a + 1) % testimonials.length);
  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-32 px-6 bg-ceu">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        <div className="relative">
          <div className="absolute -top-12 -left-8 text-terra opacity-10 font-display text-[12rem] leading-none">"</div>
          <div className="h-[300px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <p className="font-sans text-xl md:text-3xl text-ferro leading-relaxed mb-8">
                  {testimonials[active].quote}
                </p>
                <div>
                  <h4 className="font-display text-2xl uppercase tracking-wider text-mata">{testimonials[active].author}</h4>
                  <p className="font-mono text-sm text-ferro/60">{testimonials[active].farm} — {testimonials[active].city}, RS</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex gap-4 mt-8">
            <button onClick={prev} className="w-12 h-12 rounded-full border border-ferro/20 flex items-center justify-center hover:bg-accent text-ferro hover:text-white transition-all">
              &larr;
            </button>
            <button onClick={next} className="w-12 h-12 rounded-full border border-ferro/20 flex items-center justify-center hover:bg-accent text-ferro hover:text-white transition-all">
              &rarr;
            </button>
          </div>
        </div>

        <div className="h-[400px] bg-terra/5 rounded-3xl p-8 relative flex items-center justify-center overflow-hidden">
          {/* Abstract Map simple outline */}
          <svg viewBox="0 0 100 100" className="w-full h-full text-terra/10 stroke-current drop-shadow-md">
            <path strokeWidth="1" fill="none" d="M10,10 L90,10 L90,90 L10,90 Z" />
            <circle cx="20" cy="30" r="2" fill="currentColor" opacity={active === 0 ? 1 : 0.2} className="transition-all text-accent" />
            <circle cx="70" cy="25" r="2" fill="currentColor" opacity={active === 1 ? 1 : 0.2} className="transition-all text-accent" />
            <circle cx="45" cy="65" r="2" fill="currentColor" opacity={active === 2 ? 1 : 0.2} className="transition-all text-accent" />
          </svg>
        </div>

      </div>
    </section>
  );
}
