import { COLORS } from '../theme/tokens';
import { RESIDENCY_META } from '../theme/status';
import {
  EligibilityRule,
  EligibilityStatus,
  ProgramItem,
  ProgramRuleSeed,
  ProgramSeed,
  ResidentProfile,
  RuleOperator,
  UploadedDocument,
} from '../types/prototype';

export interface ProfileCompleteness {
  percent: number;
  missing: string[];
  hint: string;
}

export interface MatchMeta {
  label: string;
  backgroundColor: string;
  color: string;
  dotColor: string;
  tone: 'success' | 'gold' | 'crimson' | 'primary';
}

export const formatCurrency = (value: number): string =>
  `₱${value.toLocaleString('en-US')}`;

const compareNumber = (
  value: number,
  operator: RuleOperator,
  target: number,
): EligibilityStatus => {
  switch (operator) {
    case '==':
      return value === target ? 'MET' : 'UNMET';
    case '!=':
      return value !== target ? 'MET' : 'UNMET';
    case '>=':
      return value >= target ? 'MET' : 'UNMET';
    case '<=':
      return value <= target ? 'MET' : 'UNMET';
    case '>':
      return value > target ? 'MET' : 'UNMET';
    case '<':
      return value < target ? 'MET' : 'UNMET';
    default:
      return 'UNKNOWN';
  }
};

const evaluateResidency = (
  rule: ProgramRuleSeed,
  profile: ResidentProfile,
): Pick<EligibilityRule, 'status' | 'note' | 'profileValue'> => {
  const meta = RESIDENCY_META[profile.residencyStatus];

  if (profile.residencyStatus === rule.value) {
    return {
      status: 'MET',
      note: `Verified by ${profile.barangay}.`,
      profileValue: meta.label,
    };
  }

  if (
    profile.residencyStatus === 'PENDING_REVIEW' ||
    profile.residencyStatus === 'UNVERIFIED'
  ) {
    return {
      status: 'UNKNOWN',
      note: 'Residency verification is still in progress at the barangay.',
      profileValue: meta.label,
    };
  }

  return {
    status: 'UNMET',
    note: `Your residency status is ${meta.label.toLowerCase()}.`,
    profileValue: meta.label,
  };
};

/**
 * Deterministic rule evaluation. The result is always one of MET, UNMET, or
 * UNKNOWN so the gap analysis can explain exactly why a rule failed.
 */
export const evaluateRule = (
  rule: ProgramRuleSeed,
  profile: ResidentProfile,
  documents: UploadedDocument[],
): Pick<EligibilityRule, 'status' | 'note' | 'profileValue'> => {
  if (rule.field === 'residencyStatus') {
    return evaluateResidency(rule, profile);
  }

  if (rule.field === 'age') {
    const status = compareNumber(profile.age, rule.operator, Number(rule.value));
    return {
      status,
      note:
        status === 'MET'
          ? `Your age (${profile.age}) matches this requirement.`
          : `Your profile age is ${profile.age}. This program is limited to the published age range.`,
      profileValue: `${profile.age} years old`,
    };
  }

  if (rule.field === 'monthlyIncome') {
    if (profile.monthlyIncomeValue === null) {
      return {
        status: 'UNKNOWN',
        note: 'Add your monthly household income in Profile to resolve this check.',
        profileValue: 'Not provided',
      };
    }

    const status = compareNumber(
      profile.monthlyIncomeValue,
      rule.operator,
      Number(rule.value),
    );
    return {
      status,
      note:
        status === 'MET'
          ? `Your declared income is ${formatCurrency(profile.monthlyIncomeValue)}.`
          : `Your declared income is ${formatCurrency(profile.monthlyIncomeValue)}.`,
      profileValue: formatCurrency(profile.monthlyIncomeValue),
    };
  }

  if (rule.field === 'householdSize') {
    const status = compareNumber(
      profile.householdSize,
      rule.operator,
      Number(rule.value),
    );
    return {
      status,
      note:
        status === 'MET'
          ? `Your household has ${profile.householdSize} members.`
          : `Your household has ${profile.householdSize} members.`,
      profileValue: `${profile.householdSize} members`,
    };
  }

  if (rule.field === 'pwdStatus') {
    return {
      status: profile.isPwd ? 'MET' : 'UNMET',
      note: profile.isPwd
        ? 'Your profile declares a registered PWD status.'
        : 'Your profile does not declare a PWD status. Update it in Profile if this applies to you.',
      profileValue: profile.isPwd ? 'Registered PWD' : 'Not registered',
    };
  }

  if (rule.field === 'soloParentStatus') {
    return {
      status: profile.isSoloParent ? 'MET' : 'UNMET',
      note: profile.isSoloParent
        ? 'Your profile declares a solo parent status.'
        : 'Your profile does not declare a solo parent status. Update it in Profile if this applies to you.',
      profileValue: profile.isSoloParent ? 'Solo parent' : 'Not declared',
    };
  }

  if (rule.field === 'studentStatus') {
    return {
      status: profile.isStudent ? 'MET' : 'UNMET',
      note: profile.isStudent
        ? 'Your profile declares that you are currently enrolled.'
        : 'Your profile does not declare a current student status.',
      profileValue: profile.isStudent ? 'Enrolled student' : 'Not declared',
    };
  }

  if (rule.field === 'document') {
    const attached = documents.find(
      (document) =>
        document.docType === rule.value || document.name === rule.value,
    );
    return {
      status: attached ? 'MET' : 'UNKNOWN',
      note: attached
        ? `${rule.value} is attached to this application.`
        : `Upload ${rule.value} to resolve this check.`,
      profileValue: attached ? 'Attached' : 'Not attached',
    };
  }

  return {
    status: 'UNKNOWN',
    note: 'This rule needs one more detail before it can be evaluated.',
    profileValue: 'Not available',
  };
};

export const evaluateProgram = (
  program: ProgramSeed,
  profile: ResidentProfile,
  documents: UploadedDocument[],
): ProgramItem => {
  const rules = program.rules.map((rule) => ({
    ...rule,
    ...evaluateRule(rule, profile, documents),
  }));

  const metCount = rules.filter((rule) => rule.status === 'MET').length;
  const unknownCount = rules.filter((rule) => rule.status === 'UNKNOWN').length;
  const unmetCount = rules.filter((rule) => rule.status === 'UNMET').length;
  const totalRules = rules.length;

  return {
    ...program,
    rules,
    metCount,
    totalRules,
    unknownCount,
    unmetCount,
    matchPercent:
      totalRules === 0 ? 0 : Math.round((metCount / totalRules) * 100),
  };
};

export const getMatchMeta = (program: ProgramItem): MatchMeta => {
  if (program.unmetCount > 0) {
    return {
      label: 'Not eligible yet',
      backgroundColor: COLORS.crimsonLight,
      color: COLORS.crimson,
      dotColor: COLORS.crimson,
      tone: 'crimson',
    };
  }

  if (program.unknownCount > 0) {
    return {
      label: 'Needs details',
      backgroundColor: COLORS.goldLight,
      color: COLORS.goldDark,
      dotColor: COLORS.gold,
      tone: 'gold',
    };
  }

  return {
    label: 'Ready to apply',
    backgroundColor: COLORS.successLight,
    color: COLORS.success,
    dotColor: COLORS.success,
    tone: 'success',
  };
};

export const getGapSummary = (program: ProgramItem): string => {
  if (program.unmetCount > 0) {
    return `${program.unmetCount} unmet • ${program.unknownCount} to confirm`;
  }
  if (program.unknownCount > 0) {
    return `${program.unknownCount} detail${
      program.unknownCount === 1 ? '' : 's'
    } to confirm`;
  }
  return 'All criteria met';
};

export const getProfileCompleteness = (
  profile: ResidentProfile,
): ProfileCompleteness => {
  const checks = [
    { label: 'Full name', filled: profile.fullName.trim().length > 0 },
    { label: 'Birthdate', filled: profile.birthdate.trim().length > 0 },
    { label: 'Mobile number', filled: profile.mobile.trim().length > 0 },
    { label: 'Email address', filled: profile.email.trim().length > 0 },
    { label: 'Address', filled: profile.addressLine.trim().length > 0 },
    { label: 'Household size', filled: profile.householdSize > 0 },
    {
      label: 'Monthly household income',
      filled: profile.monthlyIncomeValue !== null,
    },
    { label: 'Employment', filled: profile.employment.trim().length > 0 },
    { label: 'Sector', filled: profile.sector.trim().length > 0 },
    { label: 'Valid ID', filled: profile.validId.trim().length > 0 },
  ];

  const missing = checks.filter((check) => !check.filled).map((check) => check.label);
  const percent = Math.round(((checks.length - missing.length) / checks.length) * 100);

  return {
    percent,
    missing,
    hint:
      missing.length > 0
        ? `Add ${missing[0].toLowerCase()} to complete your profile.`
        : 'Your profile is complete and ready for eligibility checks.',
  };
};
