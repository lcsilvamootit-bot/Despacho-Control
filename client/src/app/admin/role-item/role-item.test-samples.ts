import { IRoleItem, NewRoleItem } from './role-item.model';

export const sampleWithRequiredData: IRoleItem = {
  id: '0cc30329-5ac8-44e2-a3c6-08790faf523d',
  actionKey: 'ick commonly dwell',
};

export const sampleWithPartialData: IRoleItem = {
  id: 'bdaad715-b4ab-404c-b222-aff8e8d7c5cb',
  actionKey: 'lack puritan',
  label: 'aw',
};

export const sampleWithFullData: IRoleItem = {
  id: '964fb244-3697-41df-a347-79f66eb77509',
  actionKey: 'even ack sailor',
  label: 'why coolly',
};

export const sampleWithNewData: NewRoleItem = {
  actionKey: 'massage boohoo only',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
