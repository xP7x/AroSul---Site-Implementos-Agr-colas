import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";

const stats = [
  { value: 40, label: "Anos de Mercado", suffix: "+" },
  { value: 2000, label: "Máquinas Vendidas", suffix: "+" },
  { value: 500, label: "Clientes Ativos", suffix: "+" },
  { value: 12, label: "Estados Atendidos", suffix: "" },
];

export function Numbers() {
  const containerRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      numberRefs.current.forEach((el, index) => {
        if (!el) return;
        const targetValue = stats[index].value;
        const obj = { val: 0 };
        
        gsap.to(obj, {
          val: targetValue,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
          onUpdate: () => {
            if (el.querySelector('.num-val')) {
              el.querySelector('.num-val')!.textContent = Math.floor(obj.val).toString();
            }
          }
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-accent text-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {stats.map((stat, i) => (
          <div key={i} ref={(el) => { numberRefs.current[i] = el; }} className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="font-display text-5xl md:text-7xl lg:text-8xl flex items-baseline">
              <span className="num-val">0</span>
              <span className="text-3xl md:text-5xl ml-1">{stat.suffix}</span>
            </div>
            <p className="font-sans font-bold uppercase tracking-widest text-white/80 text-xs md:text-sm mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
