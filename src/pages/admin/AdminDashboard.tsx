import { BookOpen, ShoppingBag, TrendingUp, Package, CheckCircle, Clock, XCircle } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

function StatCard({ icon: Icon, label, value, color, sub }: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color: string;
  sub?: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <p className="text-3xl font-bold text-brand-dark mb-1">{value}</p>
      <p className="text-sm font-medium text-gray-500">{label}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  );
}

export default function AdminDashboard() {
  const { livros, vendas } = useAdmin();

  const livrosAtivos = livros.filter(l => l.ativo).length;
  const totalVendas = vendas.length;
  const receitaTotal = vendas
    .filter(v => v.status !== 'cancelado')
    .reduce((acc, v) => acc + v.valorTotal, 0);
  const vendasConfirmadas = vendas.filter(v => v.status === 'confirmado' || v.status === 'entregue').length;
  const vendasPendentes = vendas.filter(v => v.status === 'pendente').length;
  const vendasCanceladas = vendas.filter(v => v.status === 'cancelado').length;

  const ultimasVendas = [...vendas]
    .sort((a, b) => new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime())
    .slice(0, 5);

  const statusConfig = {
    pendente: { label: 'Pendente', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
    confirmado: { label: 'Confirmado', color: 'bg-blue-100 text-blue-700', icon: CheckCircle },
    entregue: { label: 'Entregue', color: 'bg-green-100 text-green-700', icon: CheckCircle },
    cancelado: { label: 'Cancelado', color: 'bg-red-100 text-red-600', icon: XCircle },
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-brand-dark font-serif">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Visão geral do seu negócio de livros</p>
      </div>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={BookOpen}
          label="Livros Ativos"
          value={livrosAtivos}
          color="bg-brand-gold/10 text-brand-gold"
          sub={`${livros.length} cadastrados`}
        />
        <StatCard
          icon={ShoppingBag}
          label="Total de Vendas"
          value={totalVendas}
          color="bg-brand-pink/10 text-brand-pink"
          sub={`${vendasConfirmadas} confirmadas`}
        />
        <StatCard
          icon={TrendingUp}
          label="Receita Total"
          value={`R$ ${receitaTotal.toFixed(2).replace('.', ',')}`}
          color="bg-green-100 text-green-600"
          sub="Vendas confirmadas + entregues"
        />
        <StatCard
          icon={Package}
          label="Pendentes"
          value={vendasPendentes}
          color="bg-orange-100 text-orange-600"
          sub={`${vendasCanceladas} canceladas`}
        />
      </div>

      {/* Últimas Vendas */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-base font-bold text-brand-dark">Últimas Vendas</h2>
        </div>

        {ultimasVendas.length === 0 ? (
          <div className="p-12 text-center">
            <ShoppingBag className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">Nenhuma venda registrada ainda.</p>
            <p className="text-gray-300 text-xs mt-1">As vendas aparecerão aqui quando forem cadastradas.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {ultimasVendas.map(venda => {
              const cfg = statusConfig[venda.status];
              return (
                <div key={venda.id} className="p-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-medium text-sm text-brand-dark truncate">{venda.comprador}</p>
                    <p className="text-xs text-gray-500 truncate">{venda.livroTitulo}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="text-sm font-bold text-brand-dark">
                      R$ {venda.valorTotal.toFixed(2).replace('.', ',')}
                    </span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.color}`}>
                      {cfg.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Livros com Estoque Baixo */}
      {livros.filter(l => l.estoque > 0 && l.estoque <= 10).length > 0 && (
        <div className="mt-4 bg-orange-50 border border-orange-100 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-orange-700 mb-3">⚠️ Estoque Baixo</h3>
          <div className="space-y-2">
            {livros.filter(l => l.estoque > 0 && l.estoque <= 10).map(l => (
              <div key={l.id} className="flex items-center justify-between text-sm">
                <span className="text-orange-800">{l.titulo}</span>
                <span className="font-bold text-orange-600">{l.estoque} unidades</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
