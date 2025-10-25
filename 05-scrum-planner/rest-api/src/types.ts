export type TaskStatus = 'backlog' | 'sprint' | 'in progress' | 'done';

export type Specialty = 'frontend' | 'backend' | 'fullstack' | 'devops';

export interface User {
  id: string;
  name: string;
  initials: string;
  years_experience: number;
  specialty: Specialty[];
}

export interface Task {
  id: string;
  description: string;
  complexity?: number | null;
  priority?: number | null;
  parentId?: string | null;
  status: TaskStatus;
  assignedUserId?: string | null;
}
