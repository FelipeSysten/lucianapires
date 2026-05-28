import { useState } from 'react';
import { Plus, X, Trash2, Search, CheckCircle, Clock, XCircle, Package } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import type { Venda } from '../../types';

type StatusVenda = Venda['status'];

const STATUS_CONFIG: Record<StatusVenda, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  pendente: { label: 'Pendente', color: 'text-yellow-700', bg: 'bg-yellow-100', icon: Clock },
  confirmado: { label: 'Confirmado', color: 'text-blue-700', bg: 'bg-blue-100', icon: CheckCircle },
  entregue: { label: 'Entregue', color: 'text-green-700', bg: 'bg-green-100', icon: Package },
  cancelado: { label: 'Cancelado', color: 'text-red-600', bg: 'bg-red-100', icon: XCircle },
};

type FormData = Omit<Venda, 'id' | 'criadoEm' | 'livroTitulo' | 'valorTotal'>;

const FORM_INICIAL: FormData = {
  livroId: '',
  comprador: '',
  email: '',
  telefone: '',
  quantidade: 1,
  status: 'pendente',
  observacoes: '',
};

export default function AdminVendas() {
  const { livros, vendas, adicionarVenda, atualizarStatusVenda, removerVenda } = useAdmin();
  const [busca, setBusca] = useState('');
  const [filtroStatus, setFiltroStatus] = useState<StatusVenda | 'todos'>('todos');
  const [modalAberto, setModalAberto] = useState(false);
  const [form, setForm] = useState<FormData>(FORM_INICIAL);
  const [confirmarRemocao, setConfirmarRemocao] = useState<string | null>(null);

  const livroSelecionado = livros.find(l => l.id === form.livroId);
  const valorTotal = livroSelecionado ? livroSelecionado.preco * form.quantidade : 0;

  const vendasFiltradas = vendas
    .filter(v =>
      (filtroStatus === 'todos' || v.status === filtroStatus) &&
      (v.comprador.toLowerCase().includes(busca.toLowerCase()) ||
        v.livroTitulo.toLowerCase().includes(busca.toLowerCase()) ||
        v.email.toLowerCase().includes(busca.toLowerCase()))
    )
    .sort((a, b) => new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!livroSelecionado) return;
    adicionarVenda({
      ...form,
      livroTitulo: livroSelecionado.titulo,
      valorTotal,
    });
    setModalAberto(false);
    setForm(FORM_INICIAL);
  };

  const fecharModal = () => {
    setModalAberto(false);
    setForm(FORM_INICIAL);
  };

  const formatarData = (iso: string) => {
    return new Date(iso).toLocaleDateString('pt-BR', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-brand-dark font-serif">Vendas</h1>
          <p className="text-gray-500 text-sm mt-1">{vendas.length} venda(s) registrada(s)</p>
        </div>
        <button
          onClick={() => setModalAberto(true)}
          className="bg-brand-dark text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-brand-gold transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Registrar Venda
        </button>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por comprador, livro ou email..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-brand-gold transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['todos', 'pendente', 'confirmado', 'entregue', 'cancelado'] as const).map(s => (
            <button
              key={s}
              onClick={() => setFiltroStatus(s)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
                filtroStatus === s
                  ? 'bg-brand-dark text-white border-brand-dark'
                  : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
              }`}
            >
              {s === 'todos' ? 'Todos' : STATUS_CONFIG[s].label}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de Vendas */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {vendasFiltradas.length === 0 ? (
          <div className="p-12 text-center">
            <Package className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">Nenhuma venda encontrada.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 text-left">
                  <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Comprador</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Livro</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Valor</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">Data</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {vendasFiltradas.map(venda => {
                  const cfg = STATUS_CONFIG[venda.status];
                  return (
                    <tr key={venda.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-brand-dark">{venda.comprador}</p>
                        <p className="text-xs text-gray-400">{venda.email}</p>
                        {venda.telefone && <p className="text-xs text-gray-400">{venda.telefone}</p>}
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <p className="text-sm text-gray-700 max-w-[180px] truncate">{venda.livroTitulo}</p>
                        <p className="text-xs text-gray-400">{venda.quantidade} unidade(s)</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-sm font-bold text-brand-dark">
                          R$ {venda.valorTotal.toFixed(2).replace('.', ',')}
                        </span>
                      </td>
                      <td className="px-5 py-4 hidden sm:table-cell">
                        <span className="text-xs text-gray-500">{formatarData(venda.criadoEm)}</span>
                      </td>
                      <td className="px-5 py-4">
                        <select
                          value={venda.status}
                          onChange={e => atualizarStatusVenda(venda.id, e.target.value as StatusVenda)}
                          className={`text-xs font-semibold px-2.5 py-1.5 rounded-xl border-0 cursor-pointer focus:outline-none ${cfg.bg} ${cfg.color}`}
                        >
                          {(Object.keys(STATUS_CONFIG) as StatusVenda[]).map(s => (
                            <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end">
                          <button
                            onClick={() => setConfirmarRemocao(venda.id)}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                            title="Remover"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal de Nova Venda */}
      {modalAberto && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-brand-dark font-serif">Registrar Venda</h2>
              <button onClick={fecharModal} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Livro *</label>
                <select
                  value={form.livroId}
                  onChange={e => setForm(p => ({ ...p, livroId: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                  required
                >
                  <option value="">Selecione um livro</option>
                  {livros.filter(l => l.ativo && l.estoque > 0).map(l => (
                    <option key={l.id} value={l.id}>
                      {l.titulo} — R$ {l.preco.toFixed(2).replace('.', ',')}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Nome do Comprador *</label>
                <input
                  type="text"
                  value={form.comprador}
                  onChange={e => setForm(p => ({ ...p, comprador: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                  placeholder="Nome completo"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                    placeholder="email@exemplo.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Telefone</label>
                  <input
                    type="tel"
                    value={form.telefone}
                    onChange={e => setForm(p => ({ ...p, telefone: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Quantidade *</label>
                  <input
                    type="number"
                    min="1"
                    max={livroSelecionado?.estoque ?? 999}
                    value={form.quantidade}
                    onChange={e => setForm(p => ({ ...p, quantidade: parseInt(e.target.value) || 1 }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                  <select
                    value={form.status}
                    onChange={e => setForm(p => ({ ...p, status: e.target.value as StatusVenda }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                  >
                    {(Object.keys(STATUS_CONFIG) as StatusVenda[]).map(s => (
                      <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {livroSelecionado && (
                <div className="bg-brand-gold/5 border border-brand-gold/20 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Valor Total:</span>
                    <span className="text-xl font-bold text-brand-dark">
                      R$ {valorTotal.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    {form.quantidade}x R$ {livroSelecionado.preco.toFixed(2).replace('.', ',')}
                  </p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Observações</label>
                <textarea
                  value={form.observacoes}
                  onChange={e => setForm(p => ({ ...p, observacoes: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-gold transition-colors resize-none"
                  placeholder="Endereço de entrega, forma de pagamento, etc."
                  rows={2}
                />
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
                  disabled={!form.livroId}
                  className="flex-1 bg-brand-dark text-white py-3 rounded-xl font-semibold text-sm hover:bg-brand-gold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Registrar Venda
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
            <h3 className="text-lg font-bold text-brand-dark mb-2 font-serif">Remover Venda</h3>
            <p className="text-sm text-gray-500 mb-6">
              Tem certeza que deseja remover este registro de venda?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmarRemocao(null)}
                className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-50 transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={() => { removerVenda(confirmarRemocao); setConfirmarRemocao(null); }}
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
