export interface Social {
  label: string;
  url: string;
}

export interface Profile {
  id: number;
  name: string;
  headline: string | null;
  summary: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  photo_url: string | null;
  socials: Social[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  client: string | null;
  location: string | null;
  start_date: string | null;
  end_date: string | null;
  bullets: string[];
  sort_order: number;
  visible: boolean;
}

export interface Education {
  id: string;
  school: string;
  degree: string | null;
  field: string | null;
  gpa: string | null;
  start_date: string | null;
  end_date: string | null;
  sort_order: number;
  visible: boolean;
}

export interface Skill {
  id: string;
  category: string;
  name: string;
  sort_order: number;
}

export interface Project {
  id: string;
  name: string;
  description: string | null;
  url: string | null;
  github_url: string | null;
  status: string | null;
  thumbnail_url: string | null;
  tech: string[];
  highlight: string[];
  sort_order: number;
  visible: boolean;
}

export interface Resume {
  profile: Profile | null;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
}
