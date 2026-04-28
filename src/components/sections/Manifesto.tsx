import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";

export function Manifesto() {
  const videoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax for background
      gsap.to(".manifesto-bg", {
        scale: 1.15,
        ease: "none",
        scrollTrigger: {
          trigger: videoRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });

      // Text word stagger
      const words = gsap.utils.toArray<HTMLSpanElement>(".manifesto-word");
      gsap.from(words, {
        opacity: 0.1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
          end: "bottom 40%",
          scrub: 1,
        }
      });
    }, videoRef);
    return () => ctx.revert();
  }, []);

  const phrase = "Onde a terra encontra a tecnologia.";
  const words = phrase.split(" ");

  return (
    <section ref={videoRef} className="relative h-[120vh] w-full overflow-hidden flex items-center justify-center">
      {/* Fallback image as we don't have a reliable video hosting here */}
      <div 
        className="manifesto-bg absolute inset-0 bg-cover bg-center w-full h-full scale-100 origin-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1595082084534-8c08ce8a38ae?auto=format&fit=crop&q=80&w=2000&h=1200")' }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div ref={textRef} className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-display text-6xl md:text-8xl lg:text-9xl text-white uppercase leading-[0.9]">
          {words.map((w, i) => (
            <span key={i} className="manifesto-word inline-block mr-[2vw] text-white">
              {w}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
