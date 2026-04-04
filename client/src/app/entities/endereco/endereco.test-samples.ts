import { IEndereco, NewEndereco } from './endereco.model';

export const sampleWithRequiredData: IEndereco = {
  id: '265a4e81-c54e-4254-ae4a-80d88438fa53',
  tipo: 'FABRICA',
  cep: 'faithfully',
  logradouro: 'inasmuch',
  numero: 'gadzooks brr',
  bairro: 'crystallize youthful',
  cidade: 'brightly',
  uf: 'le',
};

export const sampleWithPartialData: IEndereco = {
  id: 'db5973ee-47c4-4d69-bc35-e57479b20e4c',
  tipo: 'MATRIZ',
  cep: 'alert ecliptic',
  logradouro: 'boohoo',
  numero: 'trial amidst',
  bairro: 'by',
  cidade: 'aw',
  uf: 'su',
};

export const sampleWithFullData: IEndereco = {
  id: '052e3433-3f41-43fd-b8a8-33952961f7f5',
  tipo: 'ESCRITORIO',
  cep: 'expansion between',
  logradouro: 'consequently hence beneath',
  numero: 'seemingly marksman',
  complemento: 'swath nicely willow',
  bairro: 'squeaky cosset',
  cidade: 'fork',
  uf: 'up',
};

export const sampleWithNewData: NewEndereco = {
  tipo: 'FABRICA',
  cep: 'by concerned',
  logradouro: 'aha',
  numero: 'transparency',
  bairro: 'across buttery',
  cidade: 'hm finally',
  uf: 'fo',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
