export interface Livro {
  id: string;
  titulo: string;
  descricao: string;
  preco: number;
  precoOriginal?: number;
  capa: string;
  categoria: string;
  estoque: number;
  ativo: boolean;
  criadoEm: string;
}

export interface Venda {
  id: string;
  livroId: string;
  livroTitulo: string;
  comprador: string;
  email: string;
  telefone: string;
  quantidade: number;
  valorTotal: number;
  status: 'pendente' | 'confirmado' | 'cancelado' | 'entregue';
  criadoEm: string;
  observacoes?: string;
}
