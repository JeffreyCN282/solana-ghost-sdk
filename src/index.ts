/**
 * Ghost Protocol SDK for Solana
 * 
 * Framework-kit based SDK for agent afterlife infrastructure
 * 
 * @module @ghostprotocol/solana-sdk
 */

// Types
export {
  Soul,
  SoulState,
  SoulTrait,
  SoulTraitSchema,
  SoulStateSchema,
  ResurrectionRequest,
  PossessionRequest,
  LineageRecord,
  MemorialEntry,
  SoulRegistryAccount,
  AfterlifeAccount,
  LineageAccount,
  MemorialAccount,
} from './types/soul.js';

// Clients
export {
  GhostProtocolClient,
  GhostProtocolConfig,
} from './clients/GhostProtocolClient.js';

// Version
export const VERSION = '0.1.0';

// Re-export framework-kit types for convenience
export type {
  Address,
  Signature,
  TransactionSigner,
  Rpc,
  SolanaRpcApi,
} from '@solana/kit';
