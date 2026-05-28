import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, ShoppingBag, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';

const NAV_ITEMS = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/livros', icon: BookOpen, label: 'Livros' },
  { to: '/admin/vendas', icon: ShoppingBag, label: 'Vendas' },
];

export default function AdminLayout() {
  const { autenticado, logout } = useAdmin();
  const navigate = useNavigate();
  const [sidebarAberta, setSidebarAberta] = useState(false);

  if (!autenticado) {
    navigate('/admin/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Overlay mobile */}
      {sidebarAberta && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarAberta(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-brand-dark z-30 transform transition-transform duration-300
          ${sidebarAberta ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:z-auto flex flex-col`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <img
            src="/assets/logo poder.png"
            alt="Luciana Pires"
            className="h-10 w-auto brightness-0 invert"
            referrerPolicy="no-referrer"
          />
          <p className="text-gray-500 text-xs mt-2 uppercase tracking-wider">Painel Admin</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarAberta(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive
                  ? 'bg-brand-gold text-brand-dark'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200"
          >
            <LogOut className="w-5 h-5" />
            Sair
          </button>
          <a
            href="/"
            className="mt-2 w-full flex items-center justify-center text-xs text-gray-600 hover:text-gray-400 transition-colors py-2"
          >
            ← Ver site público
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar mobile */}
        <header className="lg:hidden bg-white border-b border-gray-200 px-4 h-16 flex items-center justify-between sticky top-0 z-10">
          <button
            onClick={() => setSidebarAberta(!sidebarAberta)}
            className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          >
            {sidebarAberta ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <img
            src="/assets/logo poder.png"
            alt="Luciana Pires"
            className="h-8 w-auto"
            referrerPolicy="no-referrer"
          />
          <div className="w-9" />
        </header>

        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
