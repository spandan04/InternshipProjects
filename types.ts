export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  code?: string;
  tags: string[];
  isExternal: boolean;
}

export interface LevelData {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  projects: Project[];
}