export interface Wall {
  /** Background of the wall */
  wall: string;
  /** Text on the wall, at least 4.5:1 against it */
  ink: string;
  /** Second paper colour, for decoration only */
  paper: string;
}

export const COBALT: Wall = { wall: '#2438c9', ink: '#ffffff', paper: '#ff9ecb' };
export const YOLK: Wall = { wall: '#ffc533', ink: '#15152e', paper: '#2438c9' };
export const EMERALD: Wall = { wall: '#0b6b54', ink: '#ffffff', paper: '#ffc533' };
export const CORAL: Wall = { wall: '#ff6a4d', ink: '#15152e', paper: '#5b1e5e' };
export const PLUM: Wall = { wall: '#5b1e5e', ink: '#ffffff', paper: '#ff6a4d' };
export const ROSE: Wall = { wall: '#ff9ecb', ink: '#15152e', paper: '#0b6b54' };

/** Neutral background for pages without a colour of their own */
export const PAPER: Wall = { wall: '#f3f5f8', ink: '#15152e', paper: '#2438c9' };

const WALLS = [COBALT, YOLK, EMERALD, CORAL, PLUM, ROSE];

/** Every collection keeps the same wall colour on all pages, derived from its slug. */
export const wallFor = (slug = ''): Wall => {
  let hash = 0;
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return WALLS[hash % WALLS.length];
};
