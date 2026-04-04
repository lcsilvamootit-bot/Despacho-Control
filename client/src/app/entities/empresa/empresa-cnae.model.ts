import { IEmpresa } from './empresa.model';

export interface IEmpresaCnae {
  id?: string;
  codigoCnae?: string | null;
  descricaoCnae?: string | null;
  empresa?: IEmpresa | null;
}

export type NewEmpresaCnae = Omit<IEmpresaCnae, 'id'> & { id: null };
