import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { IProdutoControlado } from 'app/entities/produto-controlado/produto-controlado.model';

export interface IEmpresaProduto {
  id: number;
  cotaMaximaKgAno?: number | null;
  empresa?: IEmpresa | null;
  produto?: IProdutoControlado | null;
}

export type NewEmpresaProduto = Omit<IEmpresaProduto, 'id'> & { id: null };
