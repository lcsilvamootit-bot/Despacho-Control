import { IRoleItem } from '../role-item/role-item.model';

export interface IRoleGroup {
  id: string;
  name?: string | null;
  description?: string | null;
  hasFullAccess?: boolean | null;
  roleItems?: IRoleItem[] | null;
}

export type NewRoleGroup = Omit<IRoleGroup, 'id'> & { id: null };
