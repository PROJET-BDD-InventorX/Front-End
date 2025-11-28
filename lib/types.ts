export type UserPublicData = {
  email: string;
  id: number;
  firstname: string;
  lastname: string;
  status: "student" | "manager";
  projects?: number | null;
  /** nombre de demandes d'emprunt validées */
  validatedLoans?: number | null;
  /** nombre de demandes d'emprunt refusées */
  refusedLoans?: number | null;
};

export type NavPage = {
  title: string;
  url: string;
  // icon: TablerIcon;
  icon: string;
  group?: number;
};

export type ProductItem = {
  name: string;
  category: string;
  description: string;
  quantity: number;
  /** nombre d'unités disponibles (quantity - borrowed - damaged) */
  available?: number;
  image: null;
  damaged?: number;
  borrowed?: number;
  id: number;
};

export type Project = {
  name: string;
  id: number;
  respID: number;
  description: string;
};

export type Loan = {
  // products: number[];
  productsLength: number;
  userID: number;
  projectManagerID: number;
  sendingDate: Date;
  returnDate: Date | null;
  id: number;
  project: string;
  course: string;
  status: "En attente" | "Validé" | "Refusé" | "Retourné";
};
