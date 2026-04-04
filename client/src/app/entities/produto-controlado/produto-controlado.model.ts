export interface IProdutoControlado {
  id: string;
  ncm?: string | null;
  nomeQuimico?: string | null;
  onuCode?: string | null;
  grauPericulosidade?: string | null;
}

export type NewProdutoControlado = Omit<IProdutoControlado, 'id'> & { id: null };
