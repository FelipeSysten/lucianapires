import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function AdminLogin() {
  const { autenticado, login } = useAdmin();
  const navigate = useNavigate();
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  if (autenticado) {
    navigate('/admin/dashboard');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    setCarregando(true);
    setTimeout(() => {
      const ok = login(senha);
      if (ok) {
        navigate('/admin/dashboard');
      } else {
        setErro('Senha incorreta. Verifique e tente novamente.');
        setCarregando(false);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <img
            src="/assets/logo poder.png"
            alt="Luciana Pires"
            className="h-14 w-auto mx-auto mb-6 brightness-0 invert"
            referrerPolicy="no-referrer"
          />
          <h1 className="text-3xl font-serif text-white mb-2">Área Administrativa</h1>
          <p className="text-gray-400 text-sm">Acesso restrito — Luciana Pires Coach</p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Senha de Acesso
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={mostrarSenha ? 'text' : 'password'}
                  value={senha}
                  onChange={e => setSenha(e.target.value)}
                  placeholder="Digite sua senha"
                  className="w-full bg-white/10 border border-white/10 text-white placeholder-gray-500 rounded-xl pl-11 pr-11 py-3.5 focus:outline-none focus:border-brand-gold transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setMostrarSenha(!mostrarSenha)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {mostrarSenha ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {erro && (
              <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {erro}
              </div>
            )}

            <button
              type="submit"
              disabled={carregando || !senha}
              className="w-full bg-brand-gold text-brand-dark py-3.5 rounded-xl font-bold text-base hover:bg-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {carregando ? 'Verificando...' : 'Entrar'}
            </button>
          </form>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          © {new Date().getFullYear()} Luciana Pires Coach
        </p>
      </div>
    </div>
  );
}
