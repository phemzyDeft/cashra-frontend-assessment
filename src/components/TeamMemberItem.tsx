import React from 'react';
import type { TeamMember, Status } from '../types';

interface TeamMemberItemProps {
  member: TeamMember;
  onUpdateStatus: (id: string, status: Status) => void;
}

export const TeamMemberItem: React.FC<TeamMemberItemProps> = ({ member, onUpdateStatus }) => {
  const formatDate = (isoString: string | null) => {
    if (!isoString) return '-';
    return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`member-card ${member.status}`}>
      <div className="member-info">
        <div className="member-header">
          <span className="status-dot"></span>
          <h3>{member.name}</h3>
        </div>
        <p className="role">{member.role}</p>

        <div className="member-meta">
          <div className="meta-item">
            <span>✓</span>
            <span>{member.tasksCompleted} Tasks</span>
          </div>
          {member.returnTime && (
            <div className="meta-item">
              <span>🕒</span>
              <span>Returned {formatDate(member.returnTime)}</span>
            </div>
          )}
        </div>
      </div>

      <div className="status-actions">
        <button
          className="status-btn available"
          disabled={member.status === 'available'}
          onClick={() => onUpdateStatus(member.id, 'available')}
        >
          Available
        </button>
        <button
          className="status-btn busy"
          disabled={member.status === 'busy'}
          onClick={() => onUpdateStatus(member.id, 'busy')}
        >
          Busy
        </button>
        <button
          className="status-btn offline"
          disabled={member.status === 'offline'}
          onClick={() => onUpdateStatus(member.id, 'offline')}
        >
          Offline
        </button>
      </div>
    </div>
  );
};
