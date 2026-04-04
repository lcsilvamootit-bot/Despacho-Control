import dayjs from 'dayjs/esm';

import { ILicenca, NewLicenca } from './licenca.model';

export const sampleWithRequiredData: ILicenca = {
  id: '3b323794-d215-4ac7-b5ed-42f5e2e50b18',
  orgao: 'PF',
  servico: 'past ha ouch',
  operacao: 'RENOVACAO',
  status: 'CANCELADA',
};

export const sampleWithPartialData: ILicenca = {
  id: '51bb7315-4784-49db-a1f6-7c481d35678c',
  orgao: 'IBAMA',
  servico: 'far',
  operacao: 'CONCESSAO',
  motivosAlteracao: 'subtle bah apud',
  numeroLicenca: 'whoever',
  status: 'VIGENTE',
  dataEmissao: dayjs('2026-02-24'),
  valorTaxa: 32583.7,
};

export const sampleWithFullData: ILicenca = {
  id: 'c0310f02-c5be-48c8-97c2-969ccbde51e8',
  orgao: 'PC',
  servico: 'converse',
  operacao: 'ALTERACAO',
  motivosAlteracao: 'meh',
  numeroLicenca: 'brr nor corny',
  numeroProtocolo: 'babyish since mmm',
  status: 'CANCELADA',
  dataEmissao: dayjs('2026-02-23'),
  dataVencimento: dayjs('2026-02-24'),
  dataLimiteRetorno: dayjs('2026-02-23'),
  valorTaxa: 14565.53,
  apostilamento: '../fake-data/blob/hipster.txt',
  informacoesUteis: '../fake-data/blob/hipster.txt',
  observacoes: '../fake-data/blob/hipster.txt',
};

export const sampleWithNewData: NewLicenca = {
  orgao: 'IBAMA',
  servico: 'after bleach',
  operacao: 'CONCESSAO',
  status: 'EM_RENOVACAO',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
