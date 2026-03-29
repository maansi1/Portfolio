export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  project?: string;
  projectDetails?: string;
  link?: string;
  category?: 'academic' | 'professional' | 'personal' | 'competition';
}

export const achievements: Achievement[] = [
  {
    id: 'inno-tech-north-zone-2nd-prize',
    title: '2nd Prize - Software Category (North Zone)',
    issuer: 'Pushpa Gujral Science City (InnoTech Event)',
    date: '2024',
    category: 'competition',
    project: 'Lens Care',
    projectDetails:
      'Lens Care is a smart platform for tracking lens fitting and care routines; built with user-friendly features focused on eye health safety.',
    description:
      'Secured 2nd prize in the Software Category at North Zone level during the InnoTech event held at Pushpa Gujral Science City.',
   
  },
];