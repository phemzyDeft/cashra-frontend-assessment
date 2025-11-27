import React from 'react';
import type { TeamMember } from '../types';

interface SummaryProps {
  members: TeamMember[];
}

export const Summary: React.FC<SummaryProps> = ({ members }) => {
  const availableCount = members.filter((m) => m.status === 'available').length;
  const busyCount = members.filter((m) => m.status === 'busy').length;
  const offlineCount = members.filter((m) => m.status === 'offline').length;

  return (
    <div className="summary-container">
      <div className="summary-card available">
        <h3>Available</h3>
        <p>{availableCount}</p>
      </div>
      <div className="summary-card busy">
        <h3>Busy</h3>
        <p>{busyCount}</p>
      </div>
      <div className="summary-card offline">
        <h3>Offline</h3>
        <p>{offlineCount}</p>
      </div>
    </div>
  );
};
