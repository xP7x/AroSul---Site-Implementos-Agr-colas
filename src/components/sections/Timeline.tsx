import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";

const milestones = [
  { year: "1982", title: "Fundação", desc: "Primeira oficina no interior do RS" },
  { year: "1994", title: "Expansão Sul", desc: "Fábrica em Passo Fundo" },
  { year: "2008", title: "Automatização", desc: "Sistemas GPS nativos" },
  { year: "2015", title: "Liderança", desc: "Maior vendedora do estado" },
  { year: "2026", title: "Série X", desc: "Avanço tecnológico mundial" },
];

export function Timeline() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!wrapperRef.current || !scrollContainerRef.current) return;

      const items = gsap.utils.toArray(".timeline-item");
      const totalWidth = scrollContainerRef.current.scrollWidth - window.innerWidth;

      gsap.to(scrollContainerRef.current, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: wrapperRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${totalWidth}`,
        }
      });
    }, wrapperRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapperRef} className="bg-terra text-white py-32 overflow-hidden h-screen flex items-center">
      <div className="absolute top-32 left-6 md:left-24">
        <h2 className="font-display text-5xl md:text-8xl text-solo opacity-20 relative z-0">A NOSSA JORNADA</h2>
      </div>
      
      <div ref={scrollContainerRef} className="flex flex-nowrap items-center w-[max-content] px-6 md:px-24">
        <div className="w-[10vw] shrink-0" />
        
        {milestones.map((m, i) => (
          <div key={i} className="timeline-item relative shrink-0 w-[80vw] md:w-[40vw] flex flex-col items-start px-8 group">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-solo -z-10 group-hover:bg-trigo transition-colors" />
            <div className="w-4 h-4 rounded-full bg-accent relative -translate-y-1/2 mt-[24px]" />
            
            <div className="mt-8">
              <span className="font-mono text-trigo text-xl md:text-3xl mb-2 block">{m.year}</span>
              <h3 className="font-display text-4xl mb-4 text-white uppercase">{m.title}</h3>
              <p className="font-sans text-white/70 max-w-sm">{m.desc}</p>
            </div>
          </div>
        ))}
        
        <div className="w-[30vw] shrink-0" />
      </div>
    </section>
  );
}
