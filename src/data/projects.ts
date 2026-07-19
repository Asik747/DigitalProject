export interface Project {
  id: number;
  region: string;
  name: string;
  status: string;
  budget: string;
  supplier: string;
  manager: string;
  startDate: string;
  endDate: string;
}

export const projects: Project[] = [
  {
    id: 1,
    region: "Алматы",
    name: "Smart City",
    status: "Активный",
    budget: "450 000 000 ₸",
    supplier: "ABC Company",
    manager: "Иванов И.И.",
    startDate: "01.03.2026",
    endDate: "31.12.2026",
  },

  {
    id: 2,
    region: "Алматы",
    name: "Безопасный город",
    status: "В работе",
    budget: "210 000 000 ₸",
    supplier: "KazTech",
    manager: "Петров П.П.",
    startDate: "15.02.2026",
    endDate: "20.10.2026",
  },

  {
    id: 3,
    region: "Астана",
    name: "Digital Astana",
    status: "Активный",
    budget: "980 000 000 ₸",
    supplier: "Astana IT",
    manager: "Сидоров А.А.",
    startDate: "01.01.2026",
    endDate: "31.12.2026",
  }
];