import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  ReactNode,
} from 'react';
import programsSeed from '../data/programs.json';
import historySeed from '../data/applicationHistory.json';
import adviceSeed from '../data/aiAdvice.json';
import profileSeed from '../data/residentProfile.json';
import {
  AdviceTip,
  ApplicationHistoryItem,
  ChatMessage,
  DocumentOption,
  FlowScreen,
  ProgramItem,
  RequiredDocument,
  ResidentProfile,
  ResidencyStatus,
  TabName,
  UploadedDocument,
} from '../types/prototype';

const programs = programsSeed as unknown as ProgramItem[];
const history = historySeed as unknown as ApplicationHistoryItem[];
const advice = adviceSeed as unknown as AdviceTip[];
const initialProfile = profileSeed as unknown as ResidentProfile;

const INITIAL_CHAT_MESSAGE: ChatMessage = {
  id: 'msg-welcome',
  sender: 'assistant',
  text: 'Maayong adlaw, Maria! Tell me what support you need in English, Tagalog, or Hiligaynon, and I will match you with LGU programs. These are preliminary suggestions only.',
  timestamp: 'Just now',
};

const EXTRA_DOCUMENT_OPTIONS: DocumentOption[] = [
  {
    id: 'opt-1',
    name: 'Barangay Certificate of Indigency',
    docType: 'Barangay Certificate of Indigency',
    fileSize: '412 KB',
    previewSummary: 'Certificate of indigency issued by Brgy. Jaro Proper.',
  },
  {
    id: 'opt-2',
    name: 'PhilSys National ID',
    docType: 'Valid Government ID',
    fileSize: '688 KB',
    previewSummary: 'PhilSys National ID with readable name and ID number.',
  },
  {
    id: 'opt-3',
    name: 'Certificate of Enrollment',
    docType: 'Certificate of Enrollment',
    fileSize: '526 KB',
    previewSummary: 'Current semester certificate of enrollment from the school registrar.',
  },
  {
    id: 'opt-4',
    name: 'Medical Abstract',
    docType: 'Medical Certificate / Clinical Abstract',
    fileSize: '741 KB',
    previewSummary: 'Hospital clinical abstract supporting the assistance request.',
  },
  {
    id: 'opt-5',
    name: 'Proof of Income',
    docType: 'Proof of Income',
    fileSize: '318 KB',
    previewSummary: 'Barangay-signed statement of household income.',
  },
];

const buildId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

const formatToday = () => 'Dec 2, 2026';

interface SignUpInput {
  fullName: string;
  barangay: string;
  mobile: string;
}

interface PrototypeContextValue {
  isAuthenticated: boolean;
  profile: ResidentProfile;
  activeTab: TabName;
  activeFlow: FlowScreen | null;
  programs: ProgramItem[];
  selectedProgram: ProgramItem | null;
  stagedDocuments: UploadedDocument[];
  historyItems: ApplicationHistoryItem[];
  adviceTips: AdviceTip[];
  currentAdvice: AdviceTip;
  adviceVisible: boolean;
  chatVisible: boolean;
  chatMessages: ChatMessage[];
  previewDocument: UploadedDocument | null;
  addDocumentVisible: boolean;
  successVisible: boolean;
  lastReference: string;
  lastSubmittedProgramTitle: string;
  extraDocumentOptions: DocumentOption[];
  login: () => void;
  signUp: (input: SignUpInput) => void;
  logout: () => void;
  setTab: (tab: TabName) => void;
  openProgram: (programId: string) => void;
  goBackInFlow: () => void;
  proceedToSubmission: () => void;
  uploadDocument: (required: RequiredDocument) => void;
  addDocument: (option: DocumentOption) => void;
  deleteDocument: (documentId: string) => void;
  submitCurrentApplication: () => void;
  finishSubmission: (destination: TabName) => void;
  randomizeAdvice: () => void;
  setAdviceVisible: (visible: boolean) => void;
  openChat: (initialPrompt?: string) => void;
  closeChat: () => void;
  sendChatMessage: (text: string) => void;
  openPreview: (document: UploadedDocument) => void;
  closePreview: () => void;
  openAddDocument: () => void;
  closeAddDocument: () => void;
  setResidencyStatus: (status: ResidencyStatus) => void;
}

const PrototypeContext = createContext<PrototypeContextValue | null>(null);

const pickRandomIndex = (length: number, exclude?: number) => {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  while (next === exclude) {
    next = Math.floor(Math.random() * length);
  }
  return next;
};

const findProgramByKeyword = (text: string): ProgramItem | null => {
  const query = text.toLowerCase();

  if (
    /hospital|medical|medicine|bulong|ospital|doctor|health|sakit|checkup/.test(
      query,
    )
  ) {
    return programs.find((program) => program.id === 'prog-1') ?? null;
  }
  if (
    /school|college|scholar|study|tuition|eskwela|paaral|student|enrollment|cor/.test(
      query,
    )
  ) {
    return programs.find((program) => program.id === 'prog-2') ?? null;
  }
  if (/senior|elderly|pension|osca|lolo|lola|retired/.test(query)) {
    return programs.find((program) => program.id === 'prog-3') ?? null;
  }
  if (
    /livelihood|negosyo|business|sari-sari|trabaho|income|starter|capital|vendor/.test(
      query,
    )
  ) {
    return programs.find((program) => program.id === 'prog-4') ?? null;
  }

  return null;
};

const buildReply = (text: string): ChatMessage => {
  const match = findProgramByKeyword(text);
  const id = buildId('msg');

  if (match) {
    const intro =
      match.id === 'prog-3'
        ? 'I found the senior pension program, but one rule is currently unmet on your profile. You can still review the full action plan.'
        : `I found a preliminary match: ${match.title}. You meet ${match.metCount} of ${match.totalRules} listed criteria.`;
    return {
      id,
      sender: 'assistant',
      text: `${intro} This is guidance only and is not a guarantee of approval. Tap the card to review the criteria and required documents.`,
      timestamp: 'Now',
      suggestedProgramIds: [match.id],
    };
  }

  const topMatches = [...programs]
    .sort((a, b) => b.metCount / b.totalRules - a.metCount / a.totalRules)
    .slice(0, 2);

  return {
    id,
    sender: 'assistant',
    text: 'I found a few programs based on your verified residency in Brgy. Jaro Proper. These are preliminary matches, not guaranteed approvals. Tap a program to see the full action plan.',
    timestamp: 'Now',
    suggestedProgramIds: topMatches.map((program) => program.id),
  };
};

export const PrototypeProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [profile, setProfile] = useState<ResidentProfile>(initialProfile);
  const [activeTab, setActiveTab] = useState<TabName>('Home');
  const [activeFlow, setActiveFlow] = useState<FlowScreen | null>(null);
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(
    null,
  );
  const [documentsByProgram, setDocumentsByProgram] = useState<
    Record<string, UploadedDocument[]>
  >({});
  const [historyItems, setHistoryItems] =
    useState<ApplicationHistoryItem[]>(history);
  const [adviceIndex, setAdviceIndex] = useState(() =>
    pickRandomIndex(advice.length),
  );
  const [adviceVisible, setAdviceVisibleState] = useState(true);
  const [chatVisible, setChatVisible] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    INITIAL_CHAT_MESSAGE,
  ]);
  const [previewDocument, setPreviewDocument] =
    useState<UploadedDocument | null>(null);
  const [addDocumentVisible, setAddDocumentVisible] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const [lastReference, setLastReference] = useState('');
  const [lastSubmittedProgramTitle, setLastSubmittedProgramTitle] =
    useState('');

  const selectedProgram = useMemo(
    () => programs.find((program) => program.id === selectedProgramId) ?? null,
    [selectedProgramId],
  );

  const stagedDocuments = useMemo(
    () => (selectedProgramId ? documentsByProgram[selectedProgramId] ?? [] : []),
    [documentsByProgram, selectedProgramId],
  );

  const currentAdvice = advice[adviceIndex];

  const login = useCallback(() => {
    setIsAuthenticated(true);
    setActiveTab('Home');
    setActiveFlow(null);
    setSelectedProgramId(null);
  }, []);

  const signUp = useCallback((input: SignUpInput) => {
    setProfile((current) => ({
      ...current,
      fullName: input.fullName.trim() || current.fullName,
      barangay: input.barangay,
      mobile: input.mobile.trim() || current.mobile,
      residencyStatus: 'VERIFIED',
      residencyRemark:
        'Prototype: new registrations are pre-verified so the full application flow can be explored.',
    }));
    setIsAuthenticated(true);
    setActiveTab('Home');
    setActiveFlow(null);
    setSelectedProgramId(null);
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setActiveTab('Home');
    setActiveFlow(null);
    setSelectedProgramId(null);
    setChatVisible(false);
    setChatMessages([INITIAL_CHAT_MESSAGE]);
    setSuccessVisible(false);
    setPreviewDocument(null);
    setAddDocumentVisible(false);
  }, []);

  const setTab = useCallback((tab: TabName) => {
    setActiveTab(tab);
    setActiveFlow(null);
    setSelectedProgramId(null);
    setPreviewDocument(null);
    setAddDocumentVisible(false);
  }, []);

  const openProgram = useCallback((programId: string) => {
    setSelectedProgramId(programId);
    setActiveFlow('ActionPlan');
    setPreviewDocument(null);
    setAddDocumentVisible(false);
  }, []);

  const goBackInFlow = useCallback(() => {
    setActiveFlow((current) => {
      if (current === 'Submission') return 'ActionPlan';
      return null;
    });
    setPreviewDocument(null);
    setAddDocumentVisible(false);
    setSuccessVisible(false);
  }, []);

  const proceedToSubmission = useCallback(() => {
    setActiveFlow('Submission');
    setPreviewDocument(null);
    setAddDocumentVisible(false);
  }, []);

  const uploadDocument = useCallback(
    (required: RequiredDocument) => {
      if (!selectedProgramId) return;
      setDocumentsByProgram((current) => {
        const existing = current[selectedProgramId] ?? [];
        if (existing.some((document) => document.docType === required.name)) {
          return current;
        }
        const uploaded: UploadedDocument = {
          id: buildId('doc'),
          name: required.simulatedFileName,
          docType: required.name,
          fileSize: required.fileSize,
          uploadedAt: 'Uploaded just now',
          previewSummary: `${required.name}. ${required.description}.`,
        };
        return {
          ...current,
          [selectedProgramId]: [...existing, uploaded],
        };
      });
    },
    [selectedProgramId],
  );

  const addDocument = useCallback(
    (option: DocumentOption) => {
      if (!selectedProgramId) return;
      const uploaded: UploadedDocument = {
        id: buildId('doc'),
        name: `${option.name.replace(/\s+/g, '-').toLowerCase()}.jpg`,
        docType: option.docType,
        fileSize: option.fileSize,
        uploadedAt: 'Uploaded just now',
        previewSummary: option.previewSummary,
      };
      setDocumentsByProgram((current) => ({
        ...current,
        [selectedProgramId]: [...(current[selectedProgramId] ?? []), uploaded],
      }));
      setAddDocumentVisible(false);
    },
    [selectedProgramId],
  );

  const deleteDocument = useCallback(
    (documentId: string) => {
      if (!selectedProgramId) return;
      setDocumentsByProgram((current) => ({
        ...current,
        [selectedProgramId]: (current[selectedProgramId] ?? []).filter(
          (document) => document.id !== documentId,
        ),
      }));
      setPreviewDocument((current) =>
        current?.id === documentId ? null : current,
      );
    },
    [selectedProgramId],
  );

  const submitCurrentApplication = useCallback(() => {
    if (!selectedProgram || stagedDocuments.length === 0) return;

    const referenceNo = `QF-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newItem: ApplicationHistoryItem = {
      id: buildId('app'),
      referenceNo,
      programId: selectedProgram.id,
      programTitle: selectedProgram.title,
      agency: selectedProgram.agency,
      submittedDate: formatToday(),
      stage: 'SUBMITTED',
      statusLabel: 'Submitted • Pending Barangay Review',
      documentCount: stagedDocuments.length,
      note: 'Your application is now visible to Brgy. Jaro Proper and the LGU. Barangay review is pending.',
    };

    setHistoryItems((current) => [newItem, ...current]);
    setLastReference(referenceNo);
    setLastSubmittedProgramTitle(selectedProgram.title);
    setSuccessVisible(true);
  }, [selectedProgram, stagedDocuments.length]);

  const finishSubmission = useCallback(
    (destination: TabName) => {
      setSuccessVisible(false);
      setActiveFlow(null);
      setSelectedProgramId(null);
      setActiveTab(destination);
      setPreviewDocument(null);
      setAddDocumentVisible(false);
    },
    [],
  );

  const randomizeAdvice = useCallback(() => {
    setAdviceIndex((current) => pickRandomIndex(advice.length, current));
  }, []);

  const setAdviceVisible = useCallback((visible: boolean) => {
    setAdviceVisibleState(visible);
  }, []);

  const sendChatMessage = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = {
      id: buildId('msg'),
      sender: 'resident',
      text: trimmed,
      timestamp: 'Now',
    };
    const reply = buildReply(trimmed);
    setChatMessages((current) => [...current, userMessage, reply]);
  }, []);

  const openChat = useCallback(
    (initialPrompt?: string) => {
      setChatVisible(true);
      if (initialPrompt && initialPrompt.trim()) {
        sendChatMessage(initialPrompt);
      }
    },
    [sendChatMessage],
  );

  const closeChat = useCallback(() => setChatVisible(false), []);

  const openPreview = useCallback((document: UploadedDocument) => {
    setPreviewDocument(document);
  }, []);

  const closePreview = useCallback(() => setPreviewDocument(null), []);

  const openAddDocument = useCallback(() => setAddDocumentVisible(true), []);
  const closeAddDocument = useCallback(() => setAddDocumentVisible(false), []);

  const setResidencyStatus = useCallback((status: ResidencyStatus) => {
    setProfile((current) => ({
      ...current,
      residencyStatus: status,
      residencyRemark:
        status === 'VERIFIED'
          ? 'Verified by Brgy. Jaro Proper on Nov 12, 2026'
          : 'Prototype preview: this is how the residency status appears on your profile.',
    }));
  }, []);

  const value = useMemo<PrototypeContextValue>(
    () => ({
      isAuthenticated,
      profile,
      activeTab,
      activeFlow,
      programs,
      selectedProgram,
      stagedDocuments,
      historyItems,
      adviceTips: advice,
      currentAdvice,
      adviceVisible,
      chatVisible,
      chatMessages,
      previewDocument,
      addDocumentVisible,
      successVisible,
      lastReference,
      lastSubmittedProgramTitle,
      extraDocumentOptions: EXTRA_DOCUMENT_OPTIONS,
      login,
      signUp,
      logout,
      setTab,
      openProgram,
      goBackInFlow,
      proceedToSubmission,
      uploadDocument,
      addDocument,
      deleteDocument,
      submitCurrentApplication,
      finishSubmission,
      randomizeAdvice,
      setAdviceVisible,
      openChat,
      closeChat,
      sendChatMessage,
      openPreview,
      closePreview,
      openAddDocument,
      closeAddDocument,
      setResidencyStatus,
    }),
    [
      isAuthenticated,
      profile,
      activeTab,
      activeFlow,
      selectedProgram,
      stagedDocuments,
      historyItems,
      currentAdvice,
      adviceVisible,
      chatVisible,
      chatMessages,
      previewDocument,
      addDocumentVisible,
      successVisible,
      lastReference,
      lastSubmittedProgramTitle,
      login,
      signUp,
      logout,
      setTab,
      openProgram,
      goBackInFlow,
      proceedToSubmission,
      uploadDocument,
      addDocument,
      deleteDocument,
      submitCurrentApplication,
      finishSubmission,
      randomizeAdvice,
      setAdviceVisible,
      openChat,
      closeChat,
      sendChatMessage,
      openPreview,
      closePreview,
      openAddDocument,
      closeAddDocument,
      setResidencyStatus,
    ],
  );

  return (
    <PrototypeContext.Provider value={value}>
      {children}
    </PrototypeContext.Provider>
  );
};

export const usePrototype = (): PrototypeContextValue => {
  const context = useContext(PrototypeContext);
  if (!context) {
    throw new Error('usePrototype must be used inside PrototypeProvider');
  }
  return context;
};
