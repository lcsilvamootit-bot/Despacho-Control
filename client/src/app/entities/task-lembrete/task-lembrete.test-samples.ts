import dayjs from 'dayjs/esm';

import { ITaskLembrete, NewTaskLembrete } from './task-lembrete.model';

export const sampleWithRequiredData: ITaskLembrete = {
  id: 'e983032e-6366-4479-8541-4f87b84a6eb8',
  titulo: 'dicker ha',
  status: 'CONCLUIDO',
};

export const sampleWithPartialData: ITaskLembrete = {
  id: '355c8870-2eca-4573-8656-3f327e69855e',
  titulo: 'after excitedly solidly',
  descricao: '../fake-data/blob/hipster.txt',
  status: 'CONCLUIDO',
};

export const sampleWithFullData: ITaskLembrete = {
  id: '902af23d-b37e-4810-a249-d119d6e80b95',
  titulo: 'warmly hateful wing',
  descricao: '../fake-data/blob/hipster.txt',
  dueDate: dayjs('2026-02-23T18:00'),
  status: 'PENDENTE',
};

export const sampleWithNewData: NewTaskLembrete = {
  titulo: 'lest',
  status: 'CONCLUIDO',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
