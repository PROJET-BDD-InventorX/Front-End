// export type UserPublicData = {
//   email: string;
//   id: number;
//   firstname: string;
//   lastname: string;
//   status: "student" | "manager";
//   projects?: number | null;
//   /** nombre de demandes d'emprunt validées */
//   validatedLoans?: number | null;
//   /** nombre de demandes d'emprunt refusées */
//   refusedLoans?: number | null;
// };

export type User = {
  email: string;
  id: number;
  first_name: string;
  last_name: string;
  status: "student" | "manager";
  projects?: number | null;
  /** nombre de demandes d'emprunt validées */
  accepted_requests?: number | null;
  /** nombre de demandes d'emprunt refusées */
  refused_requests?: number | null;
};

export type NavPage = {
  title: string;
  url: string;
  // icon: TablerIcon;
  icon: string;
  group?: number;
};

export type Product = {
  name: string;
  category_name: string;
  category_id: number;
  description: string;
  // quantity: number;
  /** nombre d'unités disponibles (quantity - borrowed - damaged) */
  available_items?: number;
  image?: null;
  damaged_items?: number;
  borrowed_items?: number;
  id: number;
};

export type Category = {
  id: number;
  label: string;
};

export type Project = {
  id: number;
  title: string;
  description?: string;
  start_date: Date;
  end_date: Date;
  course_name: string;
  student_ids: number[];
  team_leader_id: number;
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
