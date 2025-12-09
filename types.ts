export enum Role {
  LEADER = "Genel Yönetim",
  CAPTAIN = "Kaptan",
  MEMBER = "Üye",
  MENTOR = "Mentor"
}

export interface Skill {
  name: string;
  level: number; // 1-100
}

export interface Member {
  id: string;
  name: string;
  role: Role;
  captaincyId?: string;
  avatarUrl: string;
  title: string; // e.g., "Yazılım Geliştirici"
  bio: string;
  project: string;
  skills: Skill[];
  hobbies: string[];
  email: string;
}

export interface Captaincy {
  id: string;
  name: string;
  description: string;
  leaderId: string;
  memberCount: number;
  stats: {
    name: string;
    value: number;
  }[];
}

export interface Decision {
  id: string;
  title: string;
  description: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected' | 'implemented';
  tags: string[];
  author: string;
}

export type ViewState = 'SCHEMA' | 'DECISIONS' | 'CAPTAINCIES' | 'UGGS' | 'EVENTS' | 'SETTINGS';