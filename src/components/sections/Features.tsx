import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap";
import { cn } from "../../lib/utils";

const features = [
  {
    title: "Garantia Estendida",
    desc: "Até 5 anos de proteção total contra defeitos mecânicos e suporte prioritário em todo o estado.",
    image: "https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?auto=format&fit=crop&q=80&w=800&h=600"
  },
  {
    title: "Assistência 24/7",
    desc: "Nossa frota móvel de técnicos chega até sua propriedade em poucas horas. A colheita não pode parar.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800&h=600"
  },
  {
    title: "Peças Originais",
    desc: "Maior estoque do sul do país. Despachamos peças no mesmo dia para toda a região.",
    image: "https://images.unsplash.com/photo-1621571583000-8809fc570f7d?auto=format&fit=crop&q=80&w=800&h=600"
  },
  {
    title: "Financiamento Safra",
    desc: "Condições especiais atreladas aos resultados da sua lavoura. Crescemos junto com você.",
    image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=800&h=600"
  }
];

export function Features() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const ftItems = gsap.utils.toArray<HTMLDivElement>(".ft-item");

      ftItems.forEach((item, i) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (self.isActive) setActiveFeature(i);
          }
        });
      });

      // Pin the right visual column
      if (window.innerWidth > 768) {
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          pin: ".ft-visual",
        });
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-ferro text-white py-20 px-6 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 relative">
        
        {/* Scroll Content */}
        <div ref={leftColRef} className="pb-[50vh]">
          <h2 className="font-display text-5xl md:text-7xl mb-24 text-white">POR QUE ESCOLHER A AGROSUL</h2>
          <div className="space-y-[40vh]">
            {features.map((ft, i) => (
              <div key={i} className="ft-item relative pt-8 border-t border-white/20">
                <span className="text-trigo font-mono text-xl mb-4 block">0{i + 1}</span>
                <h3 className={cn("font-display text-4xl mb-4 transition-colors duration-300", activeFeature === i ? "text-white" : "text-white/40")}>{ft.title}</h3>
                <p className={cn("font-sans text-lg max-w-md transition-opacity duration-300", activeFeature === i ? "opacity-100" : "opacity-0")}>{ft.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pinned Visual */}
        <div className="ft-visual hidden md:flex h-screen sticky top-0 flex-col justify-center items-center">
          <div className="w-full h-[60vh] rounded-3xl overflow-hidden relative shadow-2xl">
            {features.map((ft, i) => (
              <div 
                key={i}
                className={cn(
                  "absolute inset-0 transition-opacity duration-700 bg-cover bg-center",
                  activeFeature === i ? "opacity-100 z-10" : "opacity-0 z-0"
                )}
                style={{ backgroundImage: `url(${ft.image})` }}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
