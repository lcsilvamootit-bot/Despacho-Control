import dayjs from 'dayjs/esm';
import { StatusEmpresa } from 'app/entities/enumerations/status-empresa.model';
import { PorteEmpresa } from 'app/entities/enumerations/porte-empresa.model';
import { CategoriaEmpresa } from 'app/entities/enumerations/categoria-empresa.model';
import { IEndereco } from '../endereco/endereco.model';
import { IContato } from '../contato/contato.model';
import { IDiretor } from '../diretor/diretor.model';
import { IEmpresaProduto } from '../empresa-produto/empresa-produto.model';
import { ILicenca } from '../licenca/licenca.model';
import { IEmpresaCnae } from './empresa-cnae.model';
import { IRepresentante } from '../representante/representante.model';
import { IPasta } from '../pasta/pasta.model';

export interface IEmpresa {
  id: string;
  razaoSocial?: string | null;
  nomeFantasia?: string | null;
  cnpj?: string | null;
  ie?: string | null;
  im?: string | null;
  cnaes?: IEmpresaCnae[] | null;
  cnaePrimario?: string | null;
  cnaePrimarioDescricao?: string | null;
  pasta?: IPasta | null;
  porte?: keyof typeof PorteEmpresa | null;
  categoria?: keyof typeof CategoriaEmpresa | null;
  status?: keyof typeof StatusEmpresa | null;
  createdAt?: dayjs.Dayjs | null;
  enderecos?: IEndereco[] | null;
  contatos?: IContato[] | null;
  diretores?: IDiretor[] | null;
  representantes?: IRepresentante[] | null;
  empresaProdutos?: IEmpresaProduto[] | null;
  licencas?: ILicenca[] | null;
}

export type NewEmpresa = Omit<IEmpresa, 'id'> & { id: null };
