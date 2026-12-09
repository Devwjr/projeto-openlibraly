export function Sidebar() {
  return (
    <aside className="bg-black border-r border-white/10 h-screen fixed inset-y-0 left-0 w-64 z-40 transform -translate-x-full transition duration-300 lg:translate-x-0">
      <div className="p-6">
        <h2 className="text-lg font-bold mb-6">Categorias</h2>
        <ul className="space-y-2">
          <li>
            <a href="#" className="block p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white">
              Ficção
            </a>
          </li>
          <li>
            <a href="#" className="block p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white">
              Não ficção
            </a>
          </li>
          <li>
            <a href="#" className="block p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white">
              Tecnologia
            </a>
          </li>
          <li>
            <a href="#" className="block p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white">
              Biografia
            </a>
          </li>
          <li>
            <a href="#" className="block p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white">
              Romance
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
