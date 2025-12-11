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
  denied_requests?: number | null;
};

export type Course = {
  name: string;
  id: number;
};

export type NavPage = {
  title: string;
  url: string;
  // icon: TablerIcon;
  icon: string;
  group?: number;
};

export type Copy = {
  id: number;
  serial_number: number;
  running_state: "borrowed" | "damaged" | "available";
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

  quantity?: number;

  copies_list?: Copy[];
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

export type LoanStatus =
  | "to_collect"
  | "active"
  | "done"
  | "denied"
  | undefined;

export type RequestStatus = "pending" | "processed";

export type Loan = {
  id: number;
  student_id: number;
  project_id: number;
  start_date: Date;
  end_date: Date;
  // items: {
  //   id: number;
  //   quantity: number;
  // }[];
  items: Product[];

  course_name: string;
  project_title: string;
  creation_date: Date;

  items_quantity: number;

  description_projet?: string;

  // products: number[];
  // productsLength: number;
  // projectManagerID: number;
  // sendingDate: Date;
  // returnDate: Date | null;
  request_status: RequestStatus;
  loan_status: LoanStatus;

  wished_start_date?: Date;
  wished_end_date?: Date;

  comment?: string;
  manager_id?: number;
  manager_email?: string;
};
