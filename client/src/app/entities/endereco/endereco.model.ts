import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { TipoEndereco } from 'app/entities/enumerations/tipo-endereco.model';

export interface IEndereco {
  id: string;
  tipo?: keyof typeof TipoEndereco | null;
  cep?: string | null;
  logradouro?: string | null;
  numero?: string | null;
  complemento?: string | null;
  bairro?: string | null;
  cidade?: string | null;
  uf?: string | null;
  empresa?: IEmpresa | null;
}

export type NewEndereco = Omit<IEndereco, 'id'> & { id: null };
