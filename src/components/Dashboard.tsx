import React, { useState } from 'react';
import { useTeamState } from '../hooks/useTeamState';
import { FilterBar } from './FilterBar';
import type { FilterType } from './FilterBar';
import { Summary } from './Summary';
import { TeamList } from './TeamList';

export const Dashboard: React.FC = () => {
  const { members, updateStatus } = useTeamState();
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredMembers = members.filter((member) => {
    if (filter === 'all') return true;
    return member.status === filter;
  });

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Team Availability</h1>
        <p>Real-time status tracking for your squad</p>
      </header>

      <main>
        <Summary members={members} />

        <div className="controls-section">
          <FilterBar currentFilter={filter} onFilterChange={setFilter} />
        </div>

        <TeamList members={filteredMembers} onUpdateStatus={updateStatus} />
      </main>
    </div>
  );
};
