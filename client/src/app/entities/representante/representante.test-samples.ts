import { IRepresentante, NewRepresentante } from './representante.model';

export const sampleWithRequiredData: IRepresentante = {
  id: '59f2f3e7-bba7-417c-b952-73eee049d5e3',
  nome: 'athwart',
  telefone: 'and viciously boo',
};

export const sampleWithPartialData: IRepresentante = {
  id: 'ed04a4a0-413c-4e5d-8a2a-04057a26ed25',
  nome: 'fooey',
  telefone: 'well-off blindly',
};

export const sampleWithFullData: IRepresentante = {
  id: '73d40612-a76f-4353-a611-4771442d84e9',
  nome: 'wherever',
  telefone: 'hassle inwardly athwart',
};

export const sampleWithNewData: NewRepresentante = {
  nome: 'slushy blue unless',
  telefone: 'toward wherever during',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
