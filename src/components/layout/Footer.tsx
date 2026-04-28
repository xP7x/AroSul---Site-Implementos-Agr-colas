import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-ferro text-white py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h2 className="font-display text-4xl mb-6 text-trigo">AgroSul</h2>
          <p className="text-white/60 max-w-sm">
            A força da terra, em movimento. Máquinas e implementos agrícolas de alta performance para o agronegócio gaúcho.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="font-sans font-bold uppercase tracking-wider text-sm mb-2 text-white/40">Navegação</h3>
          <Link to="/" className="hover:text-trigo transition-colors w-fit">Início</Link>
          <Link to="/produtos" className="hover:text-trigo transition-colors w-fit">Catálogo</Link>
          <Link to="/sobre" className="hover:text-trigo transition-colors w-fit">Nossa História</Link>
          <Link to="/contato" className="hover:text-trigo transition-colors w-fit">Fale Conosco</Link>
        </div>
        <div>
          <h3 className="font-sans font-bold uppercase tracking-wider text-sm mb-6 text-white/40">Fale com a gente</h3>
          <p className="mb-2">RS-153, Passo Fundo - RS</p>
          <p className="mb-2">contato@agrosul.exemplo.com</p>
          <p className="font-mono text-trigo mt-4">0800 123 4567</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
        <p>&copy; {new Date().getFullYear()} AgroSul Implementos Agrícolas.</p>
        <p>Feito para o campo.</p>
      </div>
    </footer>
  );
}
