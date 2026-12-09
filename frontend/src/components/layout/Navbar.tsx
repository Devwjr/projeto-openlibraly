export function Navbar() {
  return (
    <nav className="bg-black border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-white flex items-center justify-center text-black font-bold">
              B
            </div>
            <span className="font-bold text-xl tracking-tight">Catálogo de Livros</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="text-sm font-medium hover:text-white transition"
            >
              Início
            </a>
            <a
              href="/favoritos"
              className="text-sm font-medium hover:text-white transition"
            >
              Favoritos
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
