import { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Livro, Venda } from '../types';

const ADMIN_PASSWORD = 'luciana@2024';

const LIVROS_INICIAIS: Livro[] = [
  {
    id: '1',
    titulo: 'Desperte Seu Poder Interior',
    descricao: 'Uma jornada transformadora de autoconhecimento e desenvolvimento de liderança consciente. Aprenda a despertar o potencial que existe dentro de você.',
    preco: 47.90,
    precoOriginal: 79.90,
    capa: '',
    categoria: 'Liderança',
    estoque: 100,
    ativo: true,
    criadoEm: new Date().toISOString()
  },
  {
    id: '2',
    titulo: 'Inteligência Emocional na Prática',
    descricao: 'Técnicas práticas e comprovadas para desenvolver sua inteligência emocional e alcançar melhores resultados na vida pessoal e profissional.',
    preco: 37.90,
    precoOriginal: 59.90,
    capa: '',
    categoria: 'Autoconhecimento',
    estoque: 50,
    ativo: true,
    criadoEm: new Date().toISOString()
  },
  {
    id: '3',
    titulo: 'Carreira com Propósito',
    descricao: 'Como alinhar sua carreira com seus valores mais profundos e construir o sucesso autêntico que você realmente deseja.',
    preco: 42.90,
    precoOriginal: 69.90,
    capa: '',
    categoria: 'Carreira',
    estoque: 75,
    ativo: true,
    criadoEm: new Date().toISOString()
  }
];

interface AdminContextType {
  autenticado: boolean;
  login: (senha: string) => boolean;
  logout: () => void;
  livros: Livro[];
  adicionarLivro: (livro: Omit<Livro, 'id' | 'criadoEm'>) => void;
  atualizarLivro: (id: string, dados: Partial<Livro>) => void;
  removerLivro: (id: string) => void;
  vendas: Venda[];
  adicionarVenda: (venda: Omit<Venda, 'id' | 'criadoEm'>) => void;
  atualizarStatusVenda: (id: string, status: Venda['status']) => void;
  removerVenda: (id: string) => void;
}

const AdminContext = createContext<AdminContextType | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [autenticado, setAutenticado] = useLocalStorage('lp_admin_auth', false);
  const [livros, setLivros] = useLocalStorage<Livro[]>('lp_livros', LIVROS_INICIAIS);
  const [vendas, setVendas] = useLocalStorage<Venda[]>('lp_vendas', []);

  const login = (senha: string) => {
    if (senha === ADMIN_PASSWORD) {
      setAutenticado(true);
      return true;
    }
    return false;
  };

  const logout = () => setAutenticado(false);

  const adicionarLivro = (livro: Omit<Livro, 'id' | 'criadoEm'>) => {
    setLivros(prev => [...prev, { ...livro, id: crypto.randomUUID(), criadoEm: new Date().toISOString() }]);
  };

  const atualizarLivro = (id: string, dados: Partial<Livro>) => {
    setLivros(prev => prev.map(l => l.id === id ? { ...l, ...dados } : l));
  };

  const removerLivro = (id: string) => {
    setLivros(prev => prev.filter(l => l.id !== id));
  };

  const adicionarVenda = (venda: Omit<Venda, 'id' | 'criadoEm'>) => {
    setVendas(prev => [...prev, { ...venda, id: crypto.randomUUID(), criadoEm: new Date().toISOString() }]);
  };

  const atualizarStatusVenda = (id: string, status: Venda['status']) => {
    setVendas(prev => prev.map(v => v.id === id ? { ...v, status } : v));
  };

  const removerVenda = (id: string) => {
    setVendas(prev => prev.filter(v => v.id !== id));
  };

  return (
    <AdminContext.Provider value={{
      autenticado, login, logout,
      livros, adicionarLivro, atualizarLivro, removerLivro,
      vendas, adicionarVenda, atualizarStatusVenda, removerVenda
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin deve ser usado dentro de AdminProvider');
  return ctx;
}
