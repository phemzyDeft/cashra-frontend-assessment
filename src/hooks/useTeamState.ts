import { useState, useEffect, useCallback } from 'react';
import type { TeamMember, Status } from '../types';
import { loadState, saveState } from '../utils/storage';

export const useTeamState = () => {
  const [members, setMembers] = useState<TeamMember[]>(() => loadState());

  useEffect(() => {
    saveState(members);
  }, [members]);

  const updateStatus = useCallback((id: string, newStatus: Status) => {
    setMembers((prevMembers) =>
      prevMembers.map((member) => {
        if (member.id !== id) return member;


        let updatedMember = { ...member, status: newStatus };

        if (member.status === 'offline' && newStatus === 'available') {
          updatedMember.returnTime = new Date().toISOString();
        }

        if (member.status === 'busy' && newStatus === 'available') {
          updatedMember.tasksCompleted += 1;
        }



        return updatedMember;
      })
    );
  }, []);

  return {
    members,
    updateStatus,
  };
};
