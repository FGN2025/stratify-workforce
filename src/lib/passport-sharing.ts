import type { GameTitle } from '@/types/tenant';

export const FULL_GAME_NAMES: Record<GameTitle, string> = {
  ATS: 'American Truck Simulator',
  Farming_Sim: 'Farming Simulator 25',
  Construction_Sim: 'Construction Simulator',
  Mechanic_Sim: 'Mechanic Simulator',
  Fiber_Tech: 'Fiber-Tech Simulator',
  Roadcraft: 'Roadcraft',
  MSFS_2024: 'Microsoft Flight Simulator 2024',
  House_Flipper: 'House Flipper',
  House_Flipper_2: 'House Flipper 2',
  Electrician_Sim: 'Electrician Simulator',
  SEE_SIM: 'SEE SIM',
};

/** Return the proper display name for a simulator key, never an internal enum key. */
export function getFullGameName(gameTitle: string | null | undefined): string | null {
  if (!gameTitle) return null;
  const mapped = FULL_GAME_NAMES[gameTitle as GameTitle];
  return mapped ?? gameTitle.replace(/_/g, ' ');
}

/** Generate an opaque 256-bit Passport link identifier with no profile data. */
export function createOpaquePassportSlug(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}
