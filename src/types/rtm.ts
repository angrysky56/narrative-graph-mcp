/**
 * Core types for the Narrative Graph MCP implementing the Random Tree Model
 * @module types/rtm
 */

/**
 * Represents a clause - the atomic unit of narrative text
 */
export interface Clause {
  id: string;
  text: string;
  position: number;
  metadata?: Record<string, any>;
}

/**
 * Temporal scales for narrative compression
 */
export type TemporalScale = 'clause' | 'sentence' | 'paragraph' | 'section' | 'chapter' | 'document';

/**
 * Node in the Random Tree Model hierarchy
 */
export interface RTMNode {
  id: string;
  level: number;
  clauses: string[]; // IDs of clauses this node represents
  children: string[]; // IDs of child nodes
  parent?: string; // ID of parent node
  summary?: string; // Compressed representation
  compressionRatio: number;
  temporalScale: TemporalScale;
  metadata?: Record<string, any>;
}

/**
 * Complete Random Tree structure for a narrative
 */
export interface RandomTree {
  id: string;
  rootNodeId: string;
  nodes: Map<string, RTMNode>;
  parameters: RTMParameters;
  created: Date;
  modified: Date;
  sourceNarrativeId: string;
}

/**
 * Parameters governing RTM construction and traversal
 */
export interface RTMParameters {
  /** Maximum branching factor (K) - cognitive chunking limit */
  maxBranchingFactor: number;
  /** Maximum recall depth (D) - working memory constraint */
  maxRecallDepth: number;
  /** Compression targets per temporal scale */
  compressionTargets: Record<TemporalScale, number>;
  /** Minimum segment size for partitioning */
  minSegmentSize: number;
}

/**
 * Statistical ensemble of random trees for a narrative
 */
export interface RTMEnsemble {
  narrativeId: string;
  trees: RandomTree[];
  parameters: RTMParameters;
  statistics: EnsembleStatistics;
}

/**
 * Statistical properties of a tree ensemble
 */
export interface EnsembleStatistics {
  meanRecallLength: number;
  stdRecallLength: number;
  compressionDistribution: Record<TemporalScale, number[]>;
  scalingExponent: number | undefined; // For scale-invariant properties
}

/**
 * Narrative structure for processing
 */
export interface Narrative {
  id: string;
  title: string;
  text: string;
  clauses: Clause[];
  metadata: {
    type: 'story' | 'article' | 'dialogue' | 'technical' | 'other';
    length: number;
    created: Date;
    modified: Date;
    tags?: string[];
  };
}

/**
 * Tree traversal result at a specific depth
 */
export interface TraversalResult {
  depth: number;
  nodes: RTMNode[];
  totalClauses: number;
  compressionRatio: number;
  summary: string[];
}

/**
 * Configuration for semantic partitioning (future LLM integration)
 */
export interface SemanticPartitionConfig {
  /** LLM model to use for semantic boundaries */
  model?: string;
  /** Temperature for LLM sampling */
  temperature?: number;
  /** Custom prompt for boundary detection */
  boundaryPrompt?: string;
  /** Fallback to random partitioning if LLM fails */
  fallbackToRandom: boolean;
}

/**
 * Tree update operation for dynamic memory
 */
export interface TreeUpdate {
  type: 'add' | 'remove' | 'modify' | 'restructure';
  targetNodeId?: string;
  clauses?: Clause[];
  newStructure?: Partial<RTMNode>;
}

/**
 * Export format for tree serialization
 */
export interface RTMExport {
  version: string;
  narrative: Narrative;
  trees: RandomTree[];
  parameters: RTMParameters;
  statistics?: EnsembleStatistics;
  exported: Date;
}
