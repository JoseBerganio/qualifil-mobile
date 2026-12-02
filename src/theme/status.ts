import { COLORS } from './tokens';
import {
  ApplicationStage,
  EligibilityStatus,
  ResidencyStatus,
} from '../types/prototype';

export interface StatusStyle {
  label: string;
  backgroundColor: string;
  color: string;
  dotColor: string;
}

export const ELIGIBILITY_META: Record<EligibilityStatus, StatusStyle> = {
  MET: {
    label: 'MET',
    backgroundColor: COLORS.primaryLight,
    color: COLORS.primary,
    dotColor: COLORS.primary,
  },
  UNMET: {
    label: 'UNMET',
    backgroundColor: COLORS.crimsonLight,
    color: COLORS.crimson,
    dotColor: COLORS.crimson,
  },
  UNKNOWN: {
    label: 'UNKNOWN',
    backgroundColor: COLORS.goldLight,
    color: COLORS.goldDark,
    dotColor: COLORS.gold,
  },
};

export const STAGE_META: Record<ApplicationStage, StatusStyle> = {
  SUBMITTED: {
    label: 'Submitted',
    backgroundColor: COLORS.primaryLight,
    color: COLORS.primary,
    dotColor: COLORS.primary,
  },
  BRGY_CLEARED: {
    label: 'Barangay Cleared',
    backgroundColor: COLORS.goldLight,
    color: COLORS.goldDark,
    dotColor: COLORS.gold,
  },
  LGU_SELECTED: {
    label: 'LGU Selected',
    backgroundColor: COLORS.goldLight,
    color: COLORS.goldDark,
    dotColor: COLORS.gold,
  },
  DISTRIBUTED: {
    label: 'Distributed',
    backgroundColor: COLORS.successLight,
    color: COLORS.success,
    dotColor: COLORS.success,
  },
};

export const RESIDENCY_META: Record<ResidencyStatus, StatusStyle> = {
  VERIFIED: {
    label: 'Verified Resident',
    backgroundColor: COLORS.successLight,
    color: COLORS.success,
    dotColor: COLORS.success,
  },
  PENDING_REVIEW: {
    label: 'Pending Review',
    backgroundColor: COLORS.goldLight,
    color: COLORS.goldDark,
    dotColor: COLORS.gold,
  },
  NEEDS_CORRECTION: {
    label: 'Needs Correction',
    backgroundColor: COLORS.crimsonLight,
    color: COLORS.crimson,
    dotColor: COLORS.crimson,
  },
  UNVERIFIED: {
    label: 'Unverified',
    backgroundColor: COLORS.background,
    color: COLORS.textSecondary,
    dotColor: COLORS.textMuted,
  },
  REJECTED: {
    label: 'Rejected',
    backgroundColor: COLORS.crimsonLight,
    color: COLORS.crimson,
    dotColor: COLORS.crimson,
  },
};

export const STAGE_ORDER: ApplicationStage[] = [
  'SUBMITTED',
  'BRGY_CLEARED',
  'LGU_SELECTED',
  'DISTRIBUTED',
];
