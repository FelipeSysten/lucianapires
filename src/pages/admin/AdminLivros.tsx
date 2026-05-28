import { useState } from 'react';
import { Plus, Pencil, Trash2, X, BookOpen, ToggleLeft, ToggleRight, Search } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import type { Livro } from '../../types';

const CATEGORIAS = ['Liderança', 'Autoconhecimento', 'Coaching', 'Carreira', 'Desenvolvimento Pessoal', 'Outros'];

type FormData = Omit<Livro, 'id' | 'criadoEm'>;

const FORM_INICIAL: FormData = {
  titulo: '',
  descricao: '',
  preco: 0,
  precoOriginal: undefined,
  capa: '',
  categoria: 'Liderança',
  estoque: 1,
  ativo: true,
};

function BookCover({ capa, titulo, categoria }: { capa: string; titulo: string; categoria: string }) {
  const gradients: Record<string, string> = {
    'Liderança': 'from-amber-400 to-amber-600',
    'Autoconhecimento': 'from-pink-300 to-rose-400',
    'Carreira': 'from-blue-400 to-blue-600',
    'Coaching': 'from-purple-400 to-purple-600',
    'Desenvolvimento Pessoal': 'from-teal-400 to-teal-600',
    'Outros': 'from-gray-400 to-gray-600',
  };
  if (capa) return <img src={capa} alt={titulo} className="w-full h-full object-cover" referrerPolicy="no-referrer" />;
  const g = gradients[categoria] || gradients['Outros'];
  return (
    <div className={`w-full h-full bg-gradient-to-br ${g} flex flex-col items-center justify-center p-2 text-white`}>
      <BookOpen className="w-6 h-6 opacity-80" />
    </div>
  );
}

export default function AdminLivros() {
  const { livros, adicionarLivro, atualizarLivro, removerLivro } = useAdmin();
  const [busca, setBusca] = useState('');
  const [modalAberto, setModalAberto] = useState(false);
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(FORM_INICIAL);
  const [confirmarRemocao, setConfirmarRemocao] = useState<string | null>(null);

  const livrosFiltrados = livros.filter(l =>
    l.titulo.toLowerCase().includes(busca.toLowerCase()) ||
    l.categoria.toLowerCase().includes(busca.toLowerCase())
  );

  const abrirCadastro = () => {
    setEditandoId(null);
    setForm(FORM_INICIAL);
    setModalAberto(true);
  };

  const abrirEdicao = (livro: Livro) => {
    setEditandoId(livro.id);
    setForm({
      titulo: livro.titulo,
      descricao: livro.descricao,
      preco: livro.preco,
      precoOriginal: livro.precoOriginal,
      capa: livro.capa,
      categoria: livro.categoria,
      estoque: livro.estoque,
      ativo: livro.ativo,
    });
    setModalAberto(true);
  };

  const fecharModal = () => {
    setModalAberto(false);
    setEditandoId(null);
    setForm(FORM_INICIAL);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editandoId) {
      atualizarLivro(editandoId, form);
    } else {
      adicionarLivro(form);
    }
    fecharModal();
  };

  const handleRemover = (id: string) => {
    removerLivro(id);
    setConfirmarRemocao(null);
  };

  const handleToggleAtivo = (livro: Livro) => {
    atualizarLivro(livro.id, { ativo: !livro.ativo });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-brand-dark font-serif">Livros</h1>
          <p className="text-gray-500 text-sm mt-1">{livros.length} livro(s) cadastrado(s)</p>
        </div>
        <button
          onClick={abrirCadastro}
          className="bg-brand-dark text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-brand-gold transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Cadastrar Livro
        </button>
      </div>

      {/* Busca */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar por título ou categoria..."
          value={busca}
          onChange={e => setBusca(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-brand-gold transition-colors"
        />
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {livrosFiltrados.length === 0 ? (
          <div className="p-12 text-center">
            <BookOpen className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">Nenhum livro encontrado.</p>
            <button onClick={abrirCadastro} className="mt-4 text-brand-gold font-semibold text-sm hover:underline">
              Cadastrar primeiro livro
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 text-left">
                  <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Livro</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Categoria</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Preço</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">Estoque</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {livrosFiltrados.map(livro => (
                  <tr key={livro.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-14 rounded-lg overflow-hidden flex-shrink-0 shadow-sm">
                          <BookCover capa={livro.capa} titulo={livro.titulo} categoria={livro.categoria} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-brand-dark truncate max-w-[180px]">{livro.titulo}</p>
                          <p className="text-xs text-gray-400 truncate max-w-[180px]">{livro.descricao.slice(0, 50)}...</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                        {livro.categoria}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div>
                        <span className="text-sm font-bold text-brand-dark">
                          R$ {livro.preco.toFixed(2).replace('.', ',')}
                        </span>
                        {livro.precoOriginal && livro.precoOriginal > livro.preco && (
                          <p className="text-xs text-gray-400 line-through">
                            R$ {livro.precoOriginal.toFixed(2).replace('.', ',')}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <span className={`text-sm font-semibold ${livro.estoque === 0 ? 'text-red-500' : livro.estoque <= 10 ? 'text-orange-500' : 'text-green-600'}`}>
                        {livro.estoque}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => handleToggleAtivo(livro)}
                        className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${livro.ativo ? 'text-green-600 hover:text-green-700' : 'text-gray-400 hover:text-gray-600'}`}
                      >
                        {livro.ativo
                          ? <ToggleRight className="w-5 h-5" />
                          : <ToggleLeft className="w-5 h-5" />
                        }
                        {livro.ativo ? 'Ativo' : 'Inativo'}
                      </button>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => abrirEdicao(livro)}
                          className="p-2 text-gray-400 hover:text-brand-gold hover:bg-brand-gold/10 rounded-lg transition-all"
                          title="Editar"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setConfirmarRemocao(livro.id)}
                          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          title="Remover"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal de Cadastro/Edição */}
      {modalAberto && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-brand-dark font-serif">
                {editandoId ? 'Editar Livro' : 'Cadastrar Livro'}
              </h2>
              <button onClick={fecharModal} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Título *</label>
                <input
                  type="text"
                  value={form.titulo}
                  onChange={e => setForm(p => ({ ...p, titulo: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                  placeholder="Ex: Desperte Seu Poder Interior"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Descrição *</label>
                <textarea
                  value={form.descricao}
                  onChange={e => setForm(p => ({ ...p, descricao: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors resize-none"
                  placeholder="Descreva o livro em poucas palavras..."
                  rows={3}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Preço (R$) *</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.preco}
                    onChange={e => setForm(p => ({ ...p, preco: parseFloat(e.target.value) || 0 }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Preço Original (R$)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.precoOriginal ?? ''}
                    onChange={e => setForm(p => ({ ...p, precoOriginal: e.target.value ? parseFloat(e.target.value) : undefined }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                    placeholder="Opcional"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Categoria *</label>
                  <select
                    value={form.categoria}
                    onChange={e => setForm(p => ({ ...p, categoria: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                  >
                    {CATEGORIAS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Estoque *</label>
                  <input
                    type="number"
                    min="0"
                    value={form.estoque}
                    onChange={e => setForm(p => ({ ...p, estoque: parseInt(e.target.value) || 0 }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">URL da Capa</label>
                <input
                  type="url"
                  value={form.capa}
                  onChange={e => setForm(p => ({ ...p, capa: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                  placeholder="https://... (opcional)"
                />
                <p className="text-xs text-gray-400 mt-1">Se não informada, será exibida uma capa padrão por categoria.</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setForm(p => ({ ...p, ativo: !p.ativo }))}
                  className={`relative w-10 h-6 rounded-full transition-colors ${form.ativo ? 'bg-green-500' : 'bg-gray-300'}`}
                >
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.ativo ? 'translate-x-5' : 'translate-x-1'}`} />
                </button>
                <span className="text-sm text-gray-600">{form.ativo ? 'Visível no site' : 'Oculto no site'}</span>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={fecharModal}
                  className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl font-semibold text-sm hover:bg-gray-50 transition-all"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-brand-dark text-white py-3 rounded-xl font-semibold text-sm hover:bg-brand-gold transition-all"
                >
                  {editandoId ? 'Salvar Alterações' : 'Cadastrar Livro'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Confirmação de Remoção */}
      {confirmarRemocao && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-brand-dark mb-2 font-serif">Remover Livro</h3>
            <p className="text-sm text-gray-500 mb-6">
              Tem certeza que deseja remover este livro? Esta ação não pode ser desfeita.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmarRemocao(null)}
                className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-50 transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleRemover(confirmarRemocao)}
                className="flex-1 bg-red-500 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-red-600 transition-all"
              >
                Remover
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
