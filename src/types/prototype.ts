export type ResidencyStatus =
  | 'VERIFIED'
  | 'PENDING_REVIEW'
  | 'NEEDS_CORRECTION'
  | 'UNVERIFIED'
  | 'REJECTED';

export type EligibilityStatus = 'MET' | 'UNMET' | 'UNKNOWN';

export type ApplicationStage =
  | 'SUBMITTED'
  | 'BRGY_CLEARED'
  | 'LGU_SELECTED'
  | 'DISTRIBUTED';

export type TabName = 'Home' | 'Programs' | 'History' | 'Profile';

export type FlowScreen = 'ActionPlan' | 'Submission';

/** Language codes used by the resident guide. */
export type Language = 'eng' | 'tag' | 'hil';

/** Fields that the deterministic rule engine can evaluate. */
export type RuleField =
  | 'residencyStatus'
  | 'age'
  | 'monthlyIncome'
  | 'householdSize'
  | 'pwdStatus'
  | 'soloParentStatus'
  | 'studentStatus'
  | 'document';

export type RuleOperator = '==' | '!=' | '>=' | '<=' | '>' | '<' | 'EXISTS';

/** Editable profile fields used by the profile management screen. */
export type ProfileFieldKey =
  | 'fullName'
  | 'mobile'
  | 'email'
  | 'addressLine'
  | 'householdSize'
  | 'monthlyIncome'
  | 'employment'
  | 'sector'
  | 'languagePreference'
  | 'validId'
  | 'isPwd'
  | 'isSoloParent'
  | 'isStudent';

export interface ProgramRuleSeed {
  id: string;
  label: string;
  field: RuleField;
  operator: RuleOperator;
  value: string;
  requirement: string;
  fixHint: string;
  fixAction: 'profile' | 'document' | 'none';
  fixField?: ProfileFieldKey;
}

export interface EligibilityRule extends ProgramRuleSeed {
  status: EligibilityStatus;
  note: string;
  profileValue: string;
}

export interface RequiredDocument {
  id: string;
  name: string;
  description: string;
  fileName: string;
  fileSize: string;
}

export interface ProgramSeed {
  id: string;
  title: string;
  category: string;
  agency: string;
  benefit: string;
  deadline: string;
  tag: string;
  description: string;
  rules: ProgramRuleSeed[];
  requiredDocuments: RequiredDocument[];
}

export interface ProgramItem extends Omit<ProgramSeed, 'rules'> {
  rules: EligibilityRule[];
  metCount: number;
  totalRules: number;
  unknownCount: number;
  unmetCount: number;
  matchPercent: number;
}

export interface UploadedDocument {
  id: string;
  name: string;
  docType: string;
  fileSize: string;
  uploadedAt: string;
  previewSummary: string;
}

export interface ApplicationHistoryItem {
  id: string;
  referenceNo: string;
  programId: string;
  programTitle: string;
  agency: string;
  submittedDate: string;
  stage: ApplicationStage;
  statusLabel: string;
  documentCount: number;
  note: string;
}

export interface AdviceTip {
  id: string;
  text: string;
  language: Language;
}

export interface ChatMessage {
  id: string;
  sender: 'resident' | 'assistant';
  text: string;
  timestamp: string;
  suggestedProgramIds?: string[];
}

export interface ResidentProfile {
  id: string;
  fullName: string;
  birthdate: string;
  age: number;
  sex: string;
  civilStatus: string;
  mobile: string;
  email: string;
  barangay: string;
  lgu: string;
  addressLine: string;
  residencyStatus: ResidencyStatus;
  residencyRemark: string;
  householdSize: number;
  monthlyIncome: string;
  monthlyIncomeValue: number | null;
  employment: string;
  sector: string;
  languagePreference: string;
  validId: string;
  isPwd: boolean;
  isSoloParent: boolean;
  isStudent: boolean;
  profileCompleteness: number;
  missingFieldHint: string;
}

export interface DocumentOption {
  id: string;
  name: string;
  docType: string;
  fileSize: string;
  previewSummary: string;
}
