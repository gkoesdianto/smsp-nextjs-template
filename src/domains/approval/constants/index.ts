/**
 * Approval Domain Constants
 * Approval workflow and authorization constants
 */

// Approval workflow constants
export const APPROVAL_CONSTANTS = {
  LEVELS: {
    LEVEL_1: 'LEVEL_1', // Direct supervisor
    LEVEL_2: 'LEVEL_2', // Department head
    LEVEL_3: 'LEVEL_3', // Finance
    LEVEL_4: 'LEVEL_4', // Director
  },
  THRESHOLDS: {
    LEVEL_1_MAX_IDR: 10000000, // 10M
    LEVEL_2_MAX_IDR: 50000000, // 50M
    LEVEL_3_MAX_IDR: 200000000, // 200M
    LEVEL_4_ABOVE_IDR: 200000000, // Above 200M
  },
  STATUS: {
    PENDING: 'PENDING',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
    ESCALATED: 'ESCALATED',
  },
} as const;

// Type exports
export type ApprovalLevel = typeof APPROVAL_CONSTANTS.LEVELS[keyof typeof APPROVAL_CONSTANTS.LEVELS];
export type ApprovalStatus = typeof APPROVAL_CONSTANTS.STATUS[keyof typeof APPROVAL_CONSTANTS.STATUS];