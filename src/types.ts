export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  categoryId: string;
  type: 'Tempo Integral' | 'Meio Período' | 'Freelance' | 'Estágio';
  description: string;
  salary: string;
  postedAt: string;
  logoUrl?: string;
}

export interface Category {
  id: string;
  name: string;
  iconName: string; // To match lucide-react icons
}
