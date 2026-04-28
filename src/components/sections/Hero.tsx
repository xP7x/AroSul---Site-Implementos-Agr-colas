import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, Float } from "@react-three/drei";
import SplitType from "split-type";
import { gsap } from "../../lib/gsap";

function MachinePlaceholder() {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3, 2, 4]} />
        <meshStandardMaterial color="#E05C1A" roughness={0.4} metalness={0.6} />
      </mesh>
      <group position={[0, -1, 1.5]}>
        <mesh position={[-1.7, 0, 0]} castShadow>
          <cylinderGeometry args={[0.8, 0.8, 0.5, 32]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
        </mesh>
        <mesh position={[1.7, 0, 0]} castShadow>
          <cylinderGeometry args={[0.8, 0.8, 0.5, 32]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
        </mesh>
      </group>
      <group position={[0, -1, -1]}>
        <mesh position={[-1.7, 0, 0]} castShadow>
          <cylinderGeometry args={[1, 1, 0.6, 32]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
        </mesh>
        <mesh position={[1.7, 0, 0]} castShadow>
          <cylinderGeometry args={[1, 1, 0.6, 32]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
        </mesh>
      </group>
    </Float>
  );
}

export function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (titleRef.current && subtitleRef.current) {
      const text = new SplitType(titleRef.current, { types: "chars,words" });
      const subText = new SplitType(subtitleRef.current, { types: "lines" });

      gsap.from(text.chars, {
        y: 100,
        opacity: 0,
        rotateX: -90,
        stagger: 0.05,
        duration: 1,
        ease: "power4.out",
        delay: 1.5,
      });

      gsap.from(subText.lines, {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power2.out",
        delay: 2,
      });
    }
  }, []);

  return (
    <section className="relative w-full h-screen bg-mata overflow-hidden flex items-center">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #D4A853 0%, transparent 60%)' }} />
      
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [5, 2, 5], fov: 45 }}>
          <Environment preset="sunset" />
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
          <MachinePlaceholder />
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            autoRotate 
            autoRotateSpeed={0.5} 
            maxPolarAngle={Math.PI / 2} 
            minPolarAngle={Math.PI / 3}
          />
        </Canvas>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
        <div className="max-w-2xl">
          <p className="text-trigo font-sans font-bold uppercase tracking-widest text-sm mb-4">Desde 1982</p>
          <h1 ref={titleRef} className="font-display text-7xl md:text-8xl lg:text-[10rem] text-white leading-[0.85] mb-6 splittype-word" style={{ perspective: '1000px' }}>
            A FORÇA<br/>DA TERRA
          </h1>
          <p ref={subtitleRef} className="text-white/80 font-sans text-lg md:text-xl max-w-md mb-8">
            Máquinas feitas para o solo gaúcho. Mais potência, menos manutenção, colheitas recordes.
          </p>
          <button className="bg-accent hover:bg-opacity-90 text-white px-8 py-4 uppercase font-bold tracking-wider text-sm transition-all hover:scale-105 rounded">
            Descubra a Linha 2026
          </button>
        </div>
      </div>
    </section>
  );
}
