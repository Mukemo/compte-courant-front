export interface Tab {
  id: string;
  label: string;
}

export interface Column<T> {
  headerText: string;
  field?: keyof T;
  fields?: (keyof T)[];
  sortable?: boolean;
  columnType?: string;
  actions?: Action<T>[];
  sortDirection?: 'asc' | 'desc' | '';
}

export interface Action<T> {
  label: string;
  icon: string;
  tooltip?: string;
}

//entities of the projects

export interface User {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  surname?: string;
}

export interface Journal {
  NDepot: number;
  matricule: string;
  entreprise: string;
  cp: number;
  dateDepot: string;
  exercice: string;
  mois: number;
  nomBanque: string;
  montant: Montant;
  effectifs: Effectif;
}

export interface Montant {
  montantPaye: number;
  creditEch: number;
}

export interface Effectif {
  effectifNat: number;
  effectifExp: number;
}
