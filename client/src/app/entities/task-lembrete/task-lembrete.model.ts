import dayjs from 'dayjs/esm';
import { IUser } from 'app/entities/user/user.model';
import { StatusTask } from 'app/entities/enumerations/status-task.model';

export interface ITaskLembrete {
  id: string;
  titulo?: string | null;
  descricao?: string | null;
  dueDate?: dayjs.Dayjs | null;
  status?: keyof typeof StatusTask | null;
  isCritical?: boolean | null;
  reply?: string | null;
  repliedAt?: dayjs.Dayjs | null;
  assignedTo?: Pick<IUser, 'id' | 'login'> | null;
  createdBy?: Pick<IUser, 'id' | 'login'> | null;
}

export type NewTaskLembrete = Omit<ITaskLembrete, 'id'> & { id: null };
