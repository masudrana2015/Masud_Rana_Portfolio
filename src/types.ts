export interface TagGroup {
  group: string;
  items: string[];
}
export interface ExperienceItem {
  date: string;
  title: string;
  company: string;
  type: string;
  duration: string;
  description: string;
  highlights: string[];
  tags: string[];
}
export interface ProjectItem {
  number: string;
  type: string;
  title: string;
  description: string;
  details: string[];
  stack: string[];
  note: string;
  icon: string;
}
