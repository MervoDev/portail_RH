export type User = {
  id: number;
  name: string;
  email: string;
  role: 'EMPLOYEE' | 'ADMIN';
};

export type Absence = {
  id: number;
  user: User;
  dateDebut: string;
  dateFin: string;
  motif: string;
  statut: 'EN_ATTENTE' | 'VALIDE' | 'REFUSE';
};

export type Conge = {
  id: number;
  user: User;
  dateDebut: string;
  dateFin: string;
  motif: string;
  statut: 'EN_ATTENTE' | 'VALIDE' | 'REFUSE';
};
