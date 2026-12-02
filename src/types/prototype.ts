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

export type Language = 'en' | 'tl' | 'hil';

export interface EligibilityRule {
  id: string;
  label: string;
  status: EligibilityStatus;
  note: string;
}

export interface RequiredDocument {
  id: string;
  name: string;
  description: string;
  simulatedFileName: string;
  fileSize: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  agency: string;
  benefit: string;
  deadline: string;
  tag: string;
  metCount: number;
  totalRules: number;
  description: string;
  rules: EligibilityRule[];
  requiredDocuments: RequiredDocument[];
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
  employment: string;
  sector: string;
  languagePreference: string;
  validId: string;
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
