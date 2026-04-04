import { IProdutoControlado, NewProdutoControlado } from './produto-controlado.model';

export const sampleWithRequiredData: IProdutoControlado = {
  id: '99fca664-000a-4cd2-a999-03ebfa433f17',
  ncm: 'beside pixellate ice-cream',
  nomeQuimico: 'blah',
};

export const sampleWithPartialData: IProdutoControlado = {
  id: '031d0eba-26e4-47e4-9b26-b03d8aa0df55',
  ncm: 'less disarm',
  nomeQuimico: 'amidst',
  onuCode: 'boo pigpen',
  grauPericulosidade: 'uh-huh furthermore',
};

export const sampleWithFullData: IProdutoControlado = {
  id: '5f840321-103d-4eaa-8fc9-698e1350a071',
  ncm: 'boo putrid absent',
  nomeQuimico: 'furiously even',
  onuCode: 'sonnet apud',
  grauPericulosidade: 'fictionalize other including',
};

export const sampleWithNewData: NewProdutoControlado = {
  ncm: 'along',
  nomeQuimico: 'sentimental',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
