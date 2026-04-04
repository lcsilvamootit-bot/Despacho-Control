import { IDiretor, NewDiretor } from './diretor.model';

export const sampleWithRequiredData: IDiretor = {
  id: 'dfe7c786-5995-4bed-befb-1def1706f6d6',
  nomeCompleto: 'round which elementary',
  cpf: 'although',
  rg: 'comfortable even bid',
};

export const sampleWithPartialData: IDiretor = {
  id: '0ae208be-0abc-43e1-8b7d-4f71bd657151',
  nomeCompleto: 'yippee',
  cpf: 'stingy pike',
  rg: 'qua hopeful fluctuate',
  profissao: 'violent',
  isAssinantePrincipal: true,
};

export const sampleWithFullData: IDiretor = {
  id: 'c109aa71-b9ec-47fa-b38b-103f22be84db',
  nomeCompleto: 'wrathful crafty psst',
  cpf: 'coolly meanwhile',
  rg: 'uh-huh',
  cargo: 'honored accompanist',
  profissao: 'splurge gratefully',
  isAssinantePrincipal: true,
};

export const sampleWithNewData: NewDiretor = {
  nomeCompleto: 'sometimes',
  cpf: 'vice',
  rg: 'knowingly artistic',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
