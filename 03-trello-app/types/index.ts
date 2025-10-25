export type TaskStatus = 'backlog' | 'in-progress' | 'done';

export type Specialty = 'frontend' | 'backend' | 'fullstack' | 'devops';

export interface User {
  id: string;
  name: string;
  lastname: string;
  years_experience: number;
  specialty: Specialty[];
  initials: string;
}

export interface Task {
  id: string;
  description: string;
  complexity?: number;
  assignedUser?: User;
  status: TaskStatus;
}
