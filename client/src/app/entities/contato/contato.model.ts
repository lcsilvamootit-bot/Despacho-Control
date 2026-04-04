import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { TipoContato } from 'app/entities/enumerations/tipo-contato.model';

export interface IContato {
  id: string;
  nome?: string | null;
  departamento?: string | null;
  tipo?: keyof typeof TipoContato | null;
  email?: string | null;
  telefone?: string | null;
  empresa?: IEmpresa | null;
}

export type NewContato = Omit<IContato, 'id'> & { id: null };
