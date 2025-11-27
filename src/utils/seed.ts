import type { TeamMember } from '../types';

export const SEED_DATA: TeamMember[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    role: 'Frontend Engineer',
    status: 'available',
    tasksCompleted: 5,
    returnTime: null,
  },
  {
    id: '2',
    name: 'Bob Smith',
    role: 'Backend Engineer',
    status: 'busy',
    tasksCompleted: 3,
    returnTime: null,
  },
  {
    id: '3',
    name: 'Charlie Brown',
    role: 'Designer',
    status: 'offline',
    tasksCompleted: 8,
    returnTime: null,
  },
  {
    id: '4',
    name: 'Diana Prince',
    role: 'Product Manager',
    status: 'available',
    tasksCompleted: 12,
    returnTime: null,
  },
  {
    id: '5',
    name: 'Evan Wright',
    role: 'QA Engineer',
    status: 'offline',
    tasksCompleted: 2,
    returnTime: null,
  },
];
