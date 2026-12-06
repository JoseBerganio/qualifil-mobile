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
  evaluateProgram,
  getProfileCompleteness,
} from '../lib/eligibility';
import {
  AdviceTip,
  ApplicationHistoryItem,
  ChatMessage,
  DocumentOption,
  FlowScreen,
  Language,
  ProfileFieldKey,
  ProgramItem,
  ProgramSeed,
  RequiredDocument,
  ResidentProfile,
  TabName,
  UploadedDocument,
} from '../types/prototype';

const programSeeds = programsSeed as unknown as ProgramSeed[];
const history = historySeed as unknown as ApplicationHistoryItem[];
const advice = adviceSeed as unknown as AdviceTip[];
const profileSeedData = profileSeed as unknown as ResidentProfile;

const LANGUAGE_LABEL: Record<Language, string> = {
  eng: 'English',
  tag: 'Tagalog',
  hil: 'Hiligaynon',
};

const languageFromPreference = (preference: string): Language => {
  const normalized = preference.toLowerCase();
  if (normalized.includes('tagalog')) return 'tag';
  if (normalized.includes('hiligaynon')) return 'hil';
  return 'eng';
};

const formatIncome = (value: number | null): string =>
  value === null ? 'Not yet provided' : `₱${value.toLocaleString('en-US')}`;

const withProfileMeta = (profile: ResidentProfile): ResidentProfile => {
  const completeness = getProfileCompleteness(profile);
  return {
    ...profile,
    profileCompleteness: completeness.percent,
    missingFieldHint: completeness.hint,
  };
};

const initialProfile = withProfileMeta(profileSeedData);

const buildWelcomeMessage = (
  language: Language,
  profile: ResidentProfile,
): ChatMessage => {
  const firstName = profile.fullName.split(' ')[0] || 'ka';
  const texts: Record<Language, string> = {
    eng: `Maayong adlaw, ${firstName}! I can help you find CSWDO Silay programs. Ask me in English, Tagalog, or Hiligaynon.`,
    tag: `Maayong adlaw, ${firstName}! Matutulungan kita sa mga programa ng CSWDO Silay. Magtanong sa English, Tagalog, o Hiligaynon.`,
    hil: `Maayong adlaw, ${firstName}! Matabangan ko ikaw sa mga programa sang CSWDO Silay. Pamangkot sa English, Tagalog, ukon Hiligaynon.`,
  };
  return {
    id: 'msg-welcome',
    sender: 'assistant',
    text: texts[language],
    timestamp: 'Just now',
  };
};

const buildLanguageSwitchMessage = (language: Language): ChatMessage => {
  const texts: Record<Language, string> = {
    eng: 'Language set to English. How can I help with your application?',
    tag: 'Naka-Tagalog na ako. Paano kita matutulungan sa iyong aplikasyon?',
    hil: 'Hiligaynon na ang gamit ko. Paano ko ikaw matabangan sa aplikasyon mo?',
  };
  return {
    id: `msg-language-${Date.now()}`,
    sender: 'assistant',
    text: texts[language],
    timestamp: 'Now',
  };
};

const EXTRA_DOCUMENT_OPTIONS: DocumentOption[] = [
  {
    id: 'opt-1',
    name: 'Barangay Certificate of Indigency',
    docType: 'Barangay Certificate of Indigency',
    fileSize: '412 KB',
    previewSummary: 'Certificate of indigency issued by Brgy. Hawaiian, Silay City.',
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
    name: 'Medical Abstract or Hospital Bill',
    docType: 'Medical Abstract or Hospital Bill',
    fileSize: '741 KB',
    previewSummary: 'Hospital clinical abstract or bill supporting the assistance request.',
  },
  {
    id: 'opt-5',
    name: 'Proof of Income',
    docType: 'Proof of Income',
    fileSize: '318 KB',
    previewSummary: 'Barangay-signed statement of household income.',
  },
  {
    id: 'opt-6',
    name: 'PWD ID',
    docType: 'PWD ID',
    fileSize: '421 KB',
    previewSummary: 'PWD identification card issued by the LGU.',
  },
  {
    id: 'opt-7',
    name: 'Solo Parent ID or Certification',
    docType: 'Solo Parent ID or Certification',
    fileSize: '374 KB',
    previewSummary: 'Solo Parent ID or barangay certification.',
  },
  {
    id: 'opt-8',
    name: 'Grades or Transcript',
    docType: 'Grades or Transcript',
    fileSize: '355 KB',
    previewSummary: 'Latest grades or transcript of records from the school.',
  },
];

const buildId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

const formatToday = () =>
  new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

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
  chatLanguage: Language;
  chatMessages: ChatMessage[];
  previewDocument: UploadedDocument | null;
  addDocumentVisible: boolean;
  successVisible: boolean;
  profileEditorVisible: boolean;
  profileEditorFocus: ProfileFieldKey | null;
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
  setChatLanguage: (language: Language) => void;
  openPreview: (document: UploadedDocument) => void;
  closePreview: () => void;
  openAddDocument: () => void;
  closeAddDocument: () => void;
  openProfileEditor: (focus?: ProfileFieldKey) => void;
  closeProfileEditor: () => void;
  updateProfile: (updates: Partial<ResidentProfile>) => void;
  requestResidencyReview: () => void;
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

const findProgramByKeyword = (
  text: string,
  programs: ProgramItem[],
): ProgramItem | null => {
  const query = text.toLowerCase();

  if (
    /hospital|medical|medicine|bulong|ospital|doctor|health|sakit|checkup|aics|bulig|tulong/.test(
      query,
    )
  ) {
    return programs.find((program) => program.id === 'prog-aics') ?? null;
  }
  if (
    /school|college|scholar|study|tuition|eskwela|paaral|student|enrollment|cor|educational/.test(
      query,
    )
  ) {
    return programs.find((program) => program.id === 'prog-educational') ?? null;
  }
  if (/senior|elderly|pension|osca|lolo|lola|retired/.test(query)) {
    return programs.find((program) => program.id === 'prog-social-pension') ?? null;
  }
  if (/pwd|disability|disabled|assistive|wheelchair|therapy/.test(query)) {
    return programs.find((program) => program.id === 'prog-pwd') ?? null;
  }
  if (/solo parent|single parent|anak|family|welfare/.test(query)) {
    return programs.find((program) => program.id === 'prog-solo-parent') ?? null;
  }

  return null;
};

const buildReply = (
  text: string,
  language: Language,
  profile: ResidentProfile,
  programs: ProgramItem[],
): ChatMessage => {
  const match = findProgramByKeyword(text, programs);
  const id = buildId('msg');

  if (match) {
    const gapLine: Record<Language, string> = {
      eng:
        match.unmetCount > 0
          ? `${match.unmetCount} rule${
              match.unmetCount === 1 ? '' : 's'
            } are not met yet. Open the action plan to see the gap analysis.`
          : match.unknownCount > 0
            ? `${match.unknownCount} detail${
                match.unknownCount === 1 ? '' : 's'
              } still need to be confirmed. Open the action plan to fix them.`
            : 'You meet all listed criteria. Review the requirements before submitting.',
      tag:
        match.unmetCount > 0
          ? `May ${match.unmetCount} kriteriyang hindi pa natutugunan. Buksan ang action plan para makita ang gap analysis.`
          : match.unknownCount > 0
            ? `May ${match.unknownCount} detalye pang kailangang kumpirmahin. Buksan ang action plan para ayusin.`
            : 'Natutugunan mo ang lahat ng kriteriya. Suriin ang mga requirement bago mag-submit.',
      hil:
        match.unmetCount > 0
          ? `May ${match.unmetCount} ka kriteriya nga wala pa natuman. Buksan ang action plan para makita ang gap analysis.`
          : match.unknownCount > 0
            ? `May ${match.unknownCount} detalye pa nga kinahanglan kumpirmahon. Buksan ang action plan para ayuson.`
            : 'Natuman mo ang tanan nga kriteriya. Reviewha ang mga requirement antes mag-submit.',
    };

    const intro: Record<Language, string> = {
      eng: `I found a possible match: ${match.title}. You meet ${match.metCount} of ${match.totalRules} criteria.`,
      tag: `May nakita akong posibleng tugma: ${match.title}. Natutugunan mo ang ${match.metCount} sa ${match.totalRules} na kriteriya.`,
      hil: `May nakita ako nga posible nga programa: ${match.title}. Natuman mo ang ${match.metCount} sa ${match.totalRules} nga kriteriya.`,
    };

    const closing: Record<Language, string> = {
      eng: 'Final approval is made by authorized CSWDO Silay personnel.',
      tag: 'Ang final approval ay mula sa awtorisadong personnel ng CSWDO Silay.',
      hil: 'Ang final approval halin sa awtorisado nga personnel sang CSWDO Silay.',
    };

    return {
      id,
      sender: 'assistant',
      text: `${intro[language]} ${gapLine[language]} ${closing[language]}`,
      timestamp: 'Now',
      suggestedProgramIds: [match.id],
    };
  }

  const topMatches = [...programs]
    .sort((a, b) => b.matchPercent - a.matchPercent)
    .slice(0, 2);

  const fallback: Record<Language, string> = {
    eng: `I found programs based on your verified residency in ${profile.barangay}. These are guidance results, not guaranteed approvals. Tap a program to see the full gap analysis.`,
    tag: `May mga programa akong nakita base sa verified residency mo sa ${profile.barangay}. Gabay lamang ito at hindi garantiya ng approval. I-tap ang programa para makita ang gap analysis.`,
    hil: `May mga programa ako nga nakita base sa verified residency mo sa ${profile.barangay}. Giya lang ini kag indi garantiya sang approval. I-tap ang programa para makita ang gap analysis.`,
  };

  return {
    id,
    sender: 'assistant',
    text: fallback[language],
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
  const [chatLanguage, setChatLanguageState] = useState<Language>(() =>
    languageFromPreference(initialProfile.languagePreference),
  );
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => [
    buildWelcomeMessage(chatLanguage, initialProfile),
  ]);
  const [previewDocument, setPreviewDocument] =
    useState<UploadedDocument | null>(null);
  const [addDocumentVisible, setAddDocumentVisible] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const [profileEditorVisible, setProfileEditorVisible] = useState(false);
  const [profileEditorFocus, setProfileEditorFocus] =
    useState<ProfileFieldKey | null>(null);
  const [lastReference, setLastReference] = useState('');
  const [lastSubmittedProgramTitle, setLastSubmittedProgramTitle] =
    useState('');

  const programs = useMemo(
    () =>
      programSeeds.map((program) =>
        evaluateProgram(
          program,
          profile,
          documentsByProgram[program.id] ?? [],
        ),
      ),
    [documentsByProgram, profile],
  );

  const selectedProgram = useMemo(
    () => programs.find((program) => program.id === selectedProgramId) ?? null,
    [programs, selectedProgramId],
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
    setChatMessages([buildWelcomeMessage(chatLanguage, profile)]);
  }, [chatLanguage, profile]);

  const signUp = useCallback(
    (input: SignUpInput) => {
      const nextProfile = withProfileMeta({
        ...profile,
        fullName: input.fullName.trim() || profile.fullName,
        barangay: input.barangay,
        mobile: input.mobile.trim() || profile.mobile,
        residencyStatus: 'VERIFIED',
        residencyRemark: `Resident record linked to ${input.barangay}, Silay City.`,
      });
      setProfile(nextProfile);
      setChatMessages([buildWelcomeMessage(chatLanguage, nextProfile)]);
      setIsAuthenticated(true);
      setActiveTab('Home');
      setActiveFlow(null);
      setSelectedProgramId(null);
    },
    [chatLanguage, profile],
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setActiveTab('Home');
    setActiveFlow(null);
    setSelectedProgramId(null);
    setChatVisible(false);
    setChatMessages([buildWelcomeMessage(chatLanguage, profile)]);
    setSuccessVisible(false);
    setPreviewDocument(null);
    setAddDocumentVisible(false);
    setProfileEditorVisible(false);
    setProfileEditorFocus(null);
  }, [chatLanguage, profile]);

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
          name: required.fileName,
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
      note: `Your application is now visible to ${profile.barangay} and CSWDO Silay. Barangay review is pending.`,
    };

    setHistoryItems((current) => [newItem, ...current]);
    setLastReference(referenceNo);
    setLastSubmittedProgramTitle(selectedProgram.title);
    setSuccessVisible(true);
  }, [profile.barangay, selectedProgram, stagedDocuments.length]);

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

  const sendChatMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      const userMessage: ChatMessage = {
        id: buildId('msg'),
        sender: 'resident',
        text: trimmed,
        timestamp: 'Now',
      };
      const reply = buildReply(trimmed, chatLanguage, profile, programs);
      setChatMessages((current) => [...current, userMessage, reply]);
    },
    [chatLanguage, profile, programs],
  );

  const setChatLanguage = useCallback(
    (language: Language) => {
      setChatLanguageState(language);
      setProfile((current) => ({
        ...current,
        languagePreference: LANGUAGE_LABEL[language],
      }));
      setChatMessages((current) => {
        const hasUserMessages = current.some(
          (message) => message.sender === 'resident',
        );
        if (!hasUserMessages) {
          return [buildWelcomeMessage(language, profile)];
        }
        return [...current, buildLanguageSwitchMessage(language)];
      });
    },
    [profile],
  );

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

  const openProfileEditor = useCallback((focus?: ProfileFieldKey) => {
    setProfileEditorFocus(focus ?? null);
    setProfileEditorVisible(true);
  }, []);

  const closeProfileEditor = useCallback(() => {
    setProfileEditorVisible(false);
    setProfileEditorFocus(null);
  }, []);

  const updateProfile = useCallback(
    (updates: Partial<ResidentProfile>) => {
      const merged: ResidentProfile = {
        ...profile,
        ...updates,
      };

      if (updates.monthlyIncomeValue !== undefined) {
        merged.monthlyIncome = formatIncome(updates.monthlyIncomeValue);
      }

      const nextProfile = withProfileMeta(merged);
      setProfile(nextProfile);

      if (
        updates.languagePreference &&
        updates.languagePreference !== profile.languagePreference
      ) {
        const nextLanguage = languageFromPreference(updates.languagePreference);
        setChatLanguageState(nextLanguage);
        setChatMessages([buildWelcomeMessage(nextLanguage, nextProfile)]);
      } else {
        setChatMessages((current) => {
          const hasUserMessages = current.some(
            (message) => message.sender === 'resident',
          );
          return hasUserMessages
            ? current
            : [buildWelcomeMessage(chatLanguage, nextProfile)];
        });
      }
    },
    [chatLanguage, profile],
  );

  const requestResidencyReview = useCallback(() => {
    setProfile((current) =>
      withProfileMeta({
        ...current,
        residencyStatus: 'PENDING_REVIEW',
        residencyRemark:
          'Re-verification requested. Brgy. Hawaiian will review your updated details.',
      }),
    );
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
      chatLanguage,
      chatMessages,
      previewDocument,
      addDocumentVisible,
      successVisible,
      profileEditorVisible,
      profileEditorFocus,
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
      setChatLanguage,
      openPreview,
      closePreview,
      openAddDocument,
      closeAddDocument,
      openProfileEditor,
      closeProfileEditor,
      updateProfile,
      requestResidencyReview,
    }),
    [
      isAuthenticated,
      profile,
      activeTab,
      activeFlow,
      programs,
      selectedProgram,
      stagedDocuments,
      historyItems,
      currentAdvice,
      adviceVisible,
      chatVisible,
      chatLanguage,
      chatMessages,
      previewDocument,
      addDocumentVisible,
      successVisible,
      profileEditorVisible,
      profileEditorFocus,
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
      setChatLanguage,
      openPreview,
      closePreview,
      openAddDocument,
      closeAddDocument,
      openProfileEditor,
      closeProfileEditor,
      updateProfile,
      requestResidencyReview,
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
