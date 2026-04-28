import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { useStore } from "../../store/useStore";

export function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const percentageRef = useRef<HTMLSpanElement>(null);
  const setPreloaderDone = useStore((state) => state.setPreloaderDone);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        setPreloaderDone(true);
        document.body.style.overflow = "";
      },
    });

    const obj = { val: 0 };
    tl.to(obj, {
      val: 100,
      duration: 1.5,
      ease: "power2.inOut",
      onUpdate: () => {
        if (percentageRef.current) {
          percentageRef.current.textContent = Math.round(obj.val).toString();
        }
      },
    })
      .to(textRef.current, { opacity: 0, duration: 0.3 }, "-=0.3")
      .to(containerRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: "power4.inOut",
      });

    return () => {
      tl.kill();
    };
  }, [setPreloaderDone]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white"
    >
      <div ref={textRef} className="flex flex-col items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-16 w-16 text-trigo mb-4"
        >
          <path d="m12 14 4-4" />
          <path d="M3.34 19a10 10 0 1 1 17.32 0" />
        </svg>
        <div className="font-mono text-2xl tracking-widest text-trigo">
          <span ref={percentageRef}>0</span>%
        </div>
      </div>
    </div>
  );
}
