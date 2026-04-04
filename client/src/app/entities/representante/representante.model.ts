import { IEmpresa } from 'app/entities/empresa/empresa.model';

export interface IRepresentante {
  id: string;
  nomeCompleto?: string | null;
  cpf?: string | null;
  rg?: string | null;
  telefone?: string | null;
  email?: string | null;
  empresa?: IEmpresa | null;
}

export type NewRepresentante = Omit<IRepresentante, 'id'> & { id: null };
