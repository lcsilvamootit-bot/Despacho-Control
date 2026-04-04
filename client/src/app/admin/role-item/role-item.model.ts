export interface IRoleItem {
  id: string;
  actionKey?: string | null;
  label?: string | null;
}

export type NewRoleItem = Omit<IRoleItem, 'id'> & { id: null };
