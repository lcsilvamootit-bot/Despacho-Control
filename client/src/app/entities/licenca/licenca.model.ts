import dayjs from 'dayjs/esm';
import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { OrgaoEmissor } from 'app/entities/enumerations/orgao-emissor.model';
import { TipoOperacao } from 'app/entities/enumerations/tipo-operacao.model';
import { StatusLicenca } from 'app/entities/enumerations/status-licenca.model';

export interface ILicenca {
  id: string;
  orgao?: keyof typeof OrgaoEmissor | null;
  servico?: string | null;
  operacao?: keyof typeof TipoOperacao | null;
  motivosAlteracao?: string | null;
  numeroLicenca?: string | null;
  numeroProtocolo?: string | null;
  status?: keyof typeof StatusLicenca | null;
  dataEmissao?: dayjs.Dayjs | null;
  dataVencimento?: dayjs.Dayjs | null;
  dataLimiteRetorno?: dayjs.Dayjs | null;
  valorTaxa?: number | null;
  apostilamento?: string | null;
  informacoesUteis?: string | null;
  observacoes?: string | null;
  empresa?: IEmpresa | null;
}

export type NewLicenca = Omit<ILicenca, 'id'> & { id: null };
