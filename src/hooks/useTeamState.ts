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

        // Logic for state transitions
        let updatedMember = { ...member, status: newStatus };

        // Rule: If switching from offline -> available, store a "returnTime" timestamp.
        if (member.status === 'offline' && newStatus === 'available') {
          updatedMember.returnTime = new Date().toISOString();
        }

        // Rule: If switching from busy -> available, increment "tasksCompleted".
        if (member.status === 'busy' && newStatus === 'available') {
          updatedMember.tasksCompleted += 1;
        }

        // Optional cleanup: If going offline, maybe clear returnTime? 
        // The requirements don't strictly say to clear it, but it makes sense to reset it 
        // if they go offline again so the next available transition captures a new time.
        // However, to keep it simple and strictly follow "store a returnTime", I'll leave it as is 
        // or update it only when the specific transition happens. 
        // Let's decide to NOT clear it explicitly unless they go offline -> available again (which overwrites it).

        return updatedMember;
      })
    );
  }, []);

  return {
    members,
    updateStatus,
  };
};
