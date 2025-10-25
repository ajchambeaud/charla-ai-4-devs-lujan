import { User } from '@/types';

export const users: User[] = [
  {
    id: '1',
    name: 'Alice',
    lastname: 'Johnson',
    years_experience: 5,
    specialty: ['frontend', 'fullstack'],
    initials: 'AJ',
  },
  {
    id: '2',
    name: 'Bob',
    lastname: 'Smith',
    years_experience: 8,
    specialty: ['backend', 'devops'],
    initials: 'BS',
  },
  {
    id: '3',
    name: 'Carol',
    lastname: 'Davis',
    years_experience: 3,
    specialty: ['frontend'],
    initials: 'CD',
  },
  {
    id: '4',
    name: 'David',
    lastname: 'Martinez',
    years_experience: 10,
    specialty: ['fullstack', 'devops'],
    initials: 'DM',
  },
  {
    id: '5',
    name: 'Emma',
    lastname: 'Wilson',
    years_experience: 6,
    specialty: ['backend', 'fullstack'],
    initials: 'EW',
  },
];
