import { IContato, NewContato } from './contato.model';

export const sampleWithRequiredData: IContato = {
  id: '430d9567-f963-4dcd-8c58-7c3bd27dd5c4',
  nome: 'royal when',
  tipo: 'COBRANCA',
};

export const sampleWithPartialData: IContato = {
  id: 'cbe0a067-bb43-4dbf-b719-9c040ea9ab9b',
  nome: 'bravely proselytise amongst',
  tipo: 'MAPAS',
};

export const sampleWithFullData: IContato = {
  id: 'f5a4ea49-344f-45d9-8d91-81345ca517e7',
  nome: 'unconscious adolescent',
  departamento: 'scout hidden',
  tipo: 'GERAL',
  email: 'Karla.Albuquerque@bol.com.br',
  telefone: 'shadowbox responsible porter',
};

export const sampleWithNewData: NewContato = {
  nome: 'under',
  tipo: 'MAPAS',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
