export type UserPublicData = {
  email: string;
  id: number;
  firstname: string;
  lastname: string;
  status: "student" | "manager";
  projects: number | null;
};

export type NavPage = {
  title: string;
  url: string;
  // icon: TablerIcon;
  icon: string;
};

export type ProductItem = {
  name: string;
  category: string;
  description: string;
  quantity: number;
  image: null;
  id: number;
};

export type Project = {
  name: string;
  id: number;
  respID: number;
  description: string;
};
