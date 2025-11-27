# Team Availability Dashboard

A React + TypeScript application for managing team availability statuses.

## Features

- **View Team Members**: See a list of team members with their current status, role, and stats.
- **Update Status**: Toggle member status between "Available", "Busy", and "Offline".
- **Filter**: Filter the list by status.
- **Summary**: View a quick summary of the team's current availability.
- **Persistence**: Data is saved to `localStorage`, so it persists across page reloads.
- **Smart Logic**:
    - Switching from **Offline** to **Available** records the return time.
    - Switching from **Busy** to **Available** increments the "Tasks Completed" counter.

## Project Structure

```
src/
├── components/         # UI Components
│   ├── Dashboard.tsx   # Main container
│   ├── FilterBar.tsx   # Filter controls
│   ├── Summary.tsx     # Status counts
│   ├── TeamList.tsx    # List wrapper
│   └── TeamMemberItem.tsx # Individual member card
├── hooks/
│   └── useTeamState.ts # Custom hook for state management
├── types/
│   └── index.ts        # TypeScript interfaces
├── utils/
│   ├── seed.ts         # Initial data
│   └── storage.ts      # LocalStorage helpers
├── App.tsx             # Entry point
└── index.css           # Global styles
```

## Logic & Decisions

### State Management
The application uses a custom hook `useTeamState` to manage the list of team members. This hook handles:
1.  **Initialization**: It first tries to load data from `localStorage`. If none exists, it falls back to a seed list defined in `utils/seed.ts`.
2.  **Updates**: When a status update is requested, the hook applies the specific business rules (timestamping, incrementing counters) and updates the state.
3.  **Persistence**: A `useEffect` hook watches for changes in the `members` state and syncs it to `localStorage`.

### Filtering
Filtering is implemented in the `Dashboard` component. It maintains a `filter` state and computes a `filteredMembers` array to pass down to the list component. This ensures the source of truth (`members`) remains untouched while the view changes.

### Styling
The project uses standard CSS with CSS variables for consistent theming. It is fully responsive, switching to a stacked layout on smaller screens.

## How to Run

1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Start the development server:
    ```bash
    npm run dev
    ```
