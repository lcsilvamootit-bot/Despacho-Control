import { IEmpresa } from 'app/entities/empresa/empresa.model';

export interface IDiretor {
  id: string;
  nomeCompleto?: string | null;
  cpf?: string | null;
  rg?: string | null;
  cargo?: string | null;
  profissao?: string | null;
  isAssinantePrincipal?: boolean | null;
  empresa?: IEmpresa | null;
}

export type NewDiretor = Omit<IDiretor, 'id'> & { id: null };
