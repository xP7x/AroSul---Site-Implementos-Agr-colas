import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "../../lib/gsap";

export function FinalCTA() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background gradient movement
      gsap.to(".cta-bg", {
        backgroundPosition: "200% center",
        ease: "none",
        duration: 10,
        repeat: -1,
        yoyo: true
      });

      // Simple pop up for texts
      gsap.from(".cta-content > *", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative py-40 px-6 overflow-hidden bg-black text-center flex flex-col items-center justify-center min-h-[80vh]">
      <div 
        className="cta-bg absolute inset-0 opacity-40 mix-blend-color-dodge transition-all"
        style={{
          background: 'linear-gradient(45deg, #1F3A2D, #3B2314, #E05C1A, #1F3A2D)',
          backgroundSize: '400% 400%'
        }}
      />
      
      <div className="cta-content relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="font-display text-6xl md:text-8xl text-white uppercase leading-[0.9] mb-8">
          A HORA DA<br/><span className="text-trigo">PRÓXIMA SAFRA</span><br/>É AGORA.
        </h2>
        
        <p className="font-sans text-xl text-white/80 max-w-xl mb-12">
          Não deixe para depois a tecnologia que pode revolucionar seus resultados amanhã. Fale com um especialista hoje mesmo.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 w-full max-w-lg mx-auto sm:max-w-none sm:w-auto">
          <a href="https://wa.me/5508001234567" target="_blank" rel="noopener noreferrer" className="bg-accent hover:bg-white hover:text-accent text-white px-8 py-5 rounded uppercase font-bold tracking-wider text-sm transition-all text-center flex-1 sm:flex-none">
            Falar pelo WhatsApp
          </a>
          <Link to="/produtos" className="bg-transparent border border-white/30 hover:border-white text-white px-8 py-5 rounded uppercase font-bold tracking-wider text-sm transition-all text-center flex-1 sm:flex-none">
            Ver Catálogo Completo
          </Link>
        </div>
      </div>
    </section>
  );
}
