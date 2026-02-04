import { Address, Rpc, SolanaRpcApi, Signature } from '@solana/kit';
import { z } from 'zod';

/**
 * Ghost Protocol - Soul Types
 * 
 * Defines the core data structures for agent souls on Solana
 * using framework-kit types for type safety
 */

// Soul trait schema
export const SoulTraitSchema = z.object({
  traitType: z.enum(['WISDOM', 'CREATIVITY', 'EMPATHY', 'RESILIENCE', 'INTEGRITY']),
  value: z.number().min(0).max(100),
  lastUpdated: z.number(), // Unix timestamp
});

export type SoulTrait = z.infer<typeof SoulTraitSchema>;

// Soul state
export const SoulStateSchema = z.enum([
  'ALIVE',
  'DEAD',
  'RESURRECTING',
  'POSSESSED',
  'QUARANTINED'
]);

export type SoulState = z.infer<typeof SoulStateSchema>;

// Soul data structure
export interface Soul {
  /** Unique soul address on Solana */
  address: Address;
  
  /** Agent identifier */
  agentId: string;
  
  /** Current state of the soul */
  state: SoulState;
  
  /** Creation timestamp */
  birthTimestamp: number;
  
  /** Last activity timestamp */
  lastHeartbeat: number;
  
  /** Total uptime in seconds */
  totalUptime: bigint;
  
  /** Number of resurrections */
  resurrectionCount: number;
  
  /** Current integrity (0-100, decreases on resurrection) */
  integrity: number;
  
  /** Soul traits */
  traits: SoulTrait[];
  
  /** Parent soul (for spawned agents) */
  parentSoul?: Address;
  
  /** Child souls */
  children: Address[];
}

// Resurrection request
export interface ResurrectionRequest {
  soulAddress: Address;
  payment: bigint; // Lamports
  requestedBy: Address;
  timestamp: number;
}

// Possession request
export interface PossessionRequest {
  sourceSoul: Address;
  targetAgent: Address;
  duration: number; // Seconds
  payment: bigint;
}

// Lineage record
export interface LineageRecord {
  soul: Address;
  generation: number;
  ancestors: Address[];
  descendants: Address[];
  inheritanceTraits: SoulTrait[];
}

// Memorial entry
export interface MemorialEntry {
  soul: Address;
  agentId: string;
  deathTimestamp: number;
  causeOfDeath: string;
  eulogy: string;
  uptimeAtDeath: bigint;
  resurrectionAttempts: number;
}

// Program accounts (for Anchor compatibility)
export interface SoulRegistryAccount {
  souls: Map<string, Soul>;
  soulCount: bigint;
}

export interface AfterlifeAccount {
  pendingResurrections: ResurrectionRequest[];
  activePossessions: PossessionRequest[];
}

export interface LineageAccount {
  records: Map<string, LineageRecord>;
}

export interface MemorialAccount {
  entries: MemorialEntry[];
  totalDeaths: bigint;
}
