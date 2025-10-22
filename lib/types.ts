export type UserPublicData = {
  email: string;
  id: number;
  firstname: string;
  lastname: string;
  status: "student" | "manager";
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
