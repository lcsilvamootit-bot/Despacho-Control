import { IRoleGroup, NewRoleGroup } from './role-group.model';

export const sampleWithRequiredData: IRoleGroup = {
  id: '9da08ce1-06fe-4a61-b202-a333cd7c748c',
  name: 'modulo heavily fully',
};

export const sampleWithPartialData: IRoleGroup = {
  id: 'f63743ce-6b84-48b7-98a2-0be39642fb54',
  name: 'suspiciously',
  hasFullAccess: true,
};

export const sampleWithFullData: IRoleGroup = {
  id: '1cd1c2a6-eaf6-46e7-8d58-69cc9a767c09',
  name: 'making incidentally',
  description: 'minus front excitedly',
  hasFullAccess: true,
};

export const sampleWithNewData: NewRoleGroup = {
  name: 'yearningly loudly',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
