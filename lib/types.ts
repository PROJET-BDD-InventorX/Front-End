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
