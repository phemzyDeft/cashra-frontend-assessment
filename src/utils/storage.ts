import type { TeamMember } from '../types';
import { SEED_DATA } from './seed';

const STORAGE_KEY = 'team-dashboard-data';

export const loadState = (): TeamMember[] => {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (serializedState === null) {
      return SEED_DATA;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error('Could not load state', err);
    return SEED_DATA;
  }   
};

export const saveState = (state: TeamMember[]) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serializedState);
  } catch (err) {
    console.error('Could not save state', err);
  }
};
