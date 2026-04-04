import { IEmpresaProduto, NewEmpresaProduto } from './empresa-produto.model';

export const sampleWithRequiredData: IEmpresaProduto = {
  id: 19519,
};

export const sampleWithPartialData: IEmpresaProduto = {
  id: 30631,
};

export const sampleWithFullData: IEmpresaProduto = {
  id: 20489,
  cotaMaximaKgAno: 18080.99,
};

export const sampleWithNewData: NewEmpresaProduto = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
