import Link from 'next/link';

export function Sidebar() {
  return (
    <div className="sidebar w-64 fixed h-full bg-gray-900 text-white flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <i className="fas fa-car text-blue-400"></i> Locadora
        </h2>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1">
          <li>
            <Link href="/" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 transition-colors">
              <i className="fas fa-tachometer-alt w-5 text-center"></i> Dashboard
            </Link>
          </li>
          <li>
            <Link href="/clientes" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 transition-colors">
              <i className="fas fa-users w-5 text-center"></i> Clientes
            </Link>
          </li>
          <li>
            <Link href="/veiculos" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 transition-colors">
              <i className="fas fa-car w-5 text-center"></i> Veículos
            </Link>
          </li>
          <li>
            <Link href="/contratos" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 transition-colors">
              <i className="fas fa-file-contract w-5 text-center"></i> Locações
            </Link>
          </li>
          <li>
            <Link href="/financeiro" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 transition-colors">
              <i className="fas fa-wallet w-5 text-center"></i> Financeiro
            </Link>
          </li>
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
            A
          </div>
          <div>
            <p className="text-sm font-medium">Admin</p>
            <p className="text-xs text-gray-400">Online</p>
          </div>
        </div>
      </div>
    </div>
  );
}