export interface StatDetail {
  value: number;
  modifier: number;
}

export interface StatBlock {
  str: StatDetail;
  dex: StatDetail;
  con: StatDetail;
  int: StatDetail;
  wis: StatDetail;
  cha: StatDetail;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  equipped: boolean;
  type?: string;
}

export interface Skill {
  name: string;
  modifier: number;
  proficient: boolean;
}

export interface SpellSlot {
  current: number;
  max: number;
}

export interface DiceRoll {
  player: string;
  dice: string;
  result: number;
  action: string;
  timestamp: string;
}

export interface PartyMember {
  id: string;
  name: string;
  class: string;
  level: number;
  currentHP: number;
  maxHP: number;
  avatar: string;
  statusEffects: string[];
  isOnline: boolean;
  isActive?: boolean;
  lastRoll?: DiceRoll;
}

export interface Character {
  id: string;
  name: string;
  race: string;
  class: string;
  level: number;
  background: string;
  alignment: string;
  currentHP: number;
  maxHP: number;
  tempHP: number;
  armorClass: number;
  initiative: number;
  speed: number;
  proficiencyBonus: number;
  stats: StatBlock;
  skills: Skill[];
  inventory: InventoryItem[];
  equipment: string[];
  spellSlots: Record<number, SpellSlot>;
  avatar?: string;
  lastPlayed?: string;
}
