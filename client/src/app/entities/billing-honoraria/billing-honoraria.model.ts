import { IEmpresa } from 'app/entities/empresa/empresa.model';

export interface IBillingHonoraria {
  id: string;
  tipoCobranca?: string | null;
  valorBase?: number | null;
  diaVencimento?: number | null;
  empresa?: Pick<IEmpresa, 'id' | 'nomeFantasia'> | null;
}

export type NewBillingHonoraria = Omit<IBillingHonoraria, 'id'> & { id: null };
