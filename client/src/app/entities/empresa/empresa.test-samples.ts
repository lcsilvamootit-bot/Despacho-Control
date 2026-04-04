import dayjs from 'dayjs/esm';

import { IEmpresa, NewEmpresa } from './empresa.model';

export const sampleWithRequiredData: IEmpresa = {
  id: 'db69d17b-2bcd-4c02-996f-ab1e38e63e38',
  razaoSocial: 'joyous overconfidently raw',
  nomeFantasia: 'yet',
  cnpj: 'down',
};

export const sampleWithPartialData: IEmpresa = {
  id: 'ea4bc2d5-5e25-45a1-94c5-8b4e531aa1d8',
  razaoSocial: 'yippee',
  nomeFantasia: 'formal powerfully disk',
  cnpj: 'blah expense against',
  ie: 'although',
  cnae: 'above consequently opposite',
  porte: 'next towards nor',
  categoria: 'er more',
  status: 'INATIVO',
  createdAt: dayjs('2026-02-24T15:46'),
};

export const sampleWithFullData: IEmpresa = {
  id: '5a189e28-0deb-4637-b6bd-89937201cc79',
  razaoSocial: 'frozen glisten',
  nomeFantasia: 'gosh warming',
  cnpj: 'where cease why',
  ie: 'pro brr',
  im: 'though frantically save',
  cnae: 'lest triumphantly huzzah',
  porte: 'spook peter',
  categoria: 'within brightly',
  status: 'ATIVO',
  createdAt: dayjs('2026-02-24T01:22'),
};

export const sampleWithNewData: NewEmpresa = {
  razaoSocial: 'searchingly',
  nomeFantasia: 'who as modulo',
  cnpj: 'opposite',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
