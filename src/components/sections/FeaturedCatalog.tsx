import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";

const products = [
  { id: 1, title: "Colheitadeira Titan X", category: "Colheita", image: "https://images.unsplash.com/photo-1598440523091-fe6d1b8ea6bf?auto=format&fit=crop&q=80&w=600&h=800" },
  { id: 2, title: "Trator Terra Forte 500", category: "Plantio", image: "https://images.unsplash.com/photo-1627506691461-9c6bc76bba92?auto=format&fit=crop&q=80&w=600&h=800" },
  { id: 3, title: "Plantadeira Precisão S", category: "Plantio", image: "https://images.unsplash.com/photo-1605371569420-5695b28d7bc2?auto=format&fit=crop&q=80&w=600&h=800" },
];

export function FeaturedCatalog() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".product-card", {
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-6 bg-ceu">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-display text-5xl md:text-7xl text-ferro leading-none mb-4">MÁQUINAS EM<br/>DESTAQUE</h2>
            <p className="font-sans text-ferro/70 max-w-md">Equipamentos selecionados para maximizar os resultados da sua propriedade.</p>
          </div>
          <button className="text-ferro font-bold uppercase tracking-widest text-sm border-b-2 border-accent pb-1 w-fit hover:text-accent transition-colors">
            Ver Linha Completa
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((p) => (
            <div key={p.id} className="product-card group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer" style={{ perspective: "1000px" }}>
              <div className="relative h-[400px] md:h-[500px] overflow-hidden group-hover:-translate-y-2 transition-transform duration-500 ease-out">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="bg-accent text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded inline-block mb-3">{p.category}</span>
                  <h3 className="font-display text-3xl md:text-4xl text-white mb-2">{p.title}</h3>
                  <div className="h-0 group-hover:h-8 overflow-hidden transition-all duration-500 opacity-0 group-hover:opacity-100 flex items-center text-trigo font-mono text-sm">
                    <span>Ver especificações completas &rarr;</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
