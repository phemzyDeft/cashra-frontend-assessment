import React from 'react';
import type { TeamMember, Status } from '../types';
import { TeamMemberItem } from './TeamMemberItem';

interface TeamListProps {
  members: TeamMember[];
  onUpdateStatus: (id: string, status: Status) => void;
}

export const TeamList: React.FC<TeamListProps> = ({ members, onUpdateStatus }) => {
  if (members.length === 0) {
    return <div className="empty-state">No team members found.</div>;
  }

  return (
    <div className="team-list">
      {members.map((member) => (
        <TeamMemberItem
          key={member.id}
          member={member}
          onUpdateStatus={onUpdateStatus}
        />
      ))}
    </div>
  );
};
