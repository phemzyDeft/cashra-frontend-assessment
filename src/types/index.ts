export type Status = 'available' | 'busy' | 'offline';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  status: Status;
  tasksCompleted: number;
  returnTime: string | null; // ISO string
}
