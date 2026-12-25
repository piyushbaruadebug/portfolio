export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: string;
  description: string;
  impact: string;
  tags: string[];
  link: string;
  github?: string;
  image?: string;
  coordinates: string;
  securityRating?: string;
}

export interface TimelineYear {
  year: string;
  era: string;
  title: string;
  role: string;
  organization?: string;
  description: string;
  milestones: string[];
  techStack: string[];
  status?: 'ACTIVE' | 'ARCHIVED' | 'CLASSIFIED';
  focus?: string;
}
