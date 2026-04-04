export interface IPasta {
  id: string;
  numero?: number | null;
}

export type NewPasta = Omit<IPasta, 'id'> & { id: null };
