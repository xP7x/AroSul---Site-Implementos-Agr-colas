import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-ceu/80 backdrop-blur-md border-b border-ferro/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl uppercase tracking-wider text-mata">
          Agro<span className="text-trigo">Sul</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 font-sans font-medium text-sm text-ferro">
          <Link to="/produtos" className="hover:text-accent transition-colors">Produtos</Link>
          <Link to="/sobre" className="hover:text-accent transition-colors">História</Link>
          <Link to="/contato" className="hover:text-accent transition-colors">Contato</Link>
          <Link 
            to="/contato" 
            className="bg-mata text-white px-6 py-2.5 rounded hover:bg-mata/90 transition-colors uppercase tracking-widest text-xs"
          >
            Orçamento
          </Link>
        </div>
      </div>
    </nav>
  );
}
