import React, { useEffect, useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { usePrototype } from '../context/PrototypeContext';

const ID_OPTIONS = [
  'PhilSys National ID',
  "Driver's License",
  'Passport',
  'Barangay Certificate',
  'Student ID',
];

const LANGUAGE_OPTIONS = ['English', 'Tagalog', 'Hiligaynon'];

const FOCUS_COPY: Record<string, string> = {
  monthlyIncome:
    'Update your monthly household income to resolve the UNKNOWN income rule in your gap analysis.',
  householdSize:
    'Update your household size so programs with household requirements can be checked.',
  addressLine:
    'Keep your address updated so residency verification stays accurate.',
  isPwd:
    'Update your PWD declaration if this applies to you. A PWD ID is still required for the program.',
  isSoloParent:
    'Update your solo parent declaration if this applies to you. A Solo Parent ID or certification is still required.',
  isStudent:
    'Update your student declaration if you are currently enrolled. A Certificate of Enrollment is still required.',
  languagePreference:
    'Choose the language used by the program guide and your profile.',
  validId:
    'Choose the valid ID you will present to the barangay and CSWDO Silay.',
};

interface ToggleRowProps {
  label: string;
  description: string;
  value: boolean;
  onChange: (value: boolean) => void;
  highlighted?: boolean;
}

const ToggleRow: React.FC<ToggleRowProps> = ({
  label,
  description,
  value,
  onChange,
  highlighted,
}) => (
  <TouchableOpacity
    style={[styles.toggleRow, highlighted && styles.toggleRowFocused]}
    onPress={() => onChange(!value)}
    activeOpacity={0.8}
    accessibilityRole="checkbox"
    accessibilityState={{ checked: value }}
  >
    <View style={[styles.checkbox, value && styles.checkboxOn]}>
      {value ? (
        <Ionicons name="checkmark" size={14} color={COLORS.white} />
      ) : null}
    </View>
    <View style={styles.toggleBody}>
      <Text style={styles.toggleLabel}>{label}</Text>
      <Text style={styles.toggleDescription}>{description}</Text>
    </View>
  </TouchableOpacity>
);

export const ProfileEditModal: React.FC = () => {
  const {
    profile,
    profileEditorVisible,
    profileEditorFocus,
    closeProfileEditor,
    updateProfile,
  } = usePrototype();

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [householdSize, setHouseholdSize] = useState('');
  const [monthlyIncome, setMonthlyIncome] = useState('');
  const [employment, setEmployment] = useState('');
  const [sector, setSector] = useState('');
  const [validId, setValidId] = useState('');
  const [languagePreference, setLanguagePreference] = useState('English');
  const [isPwd, setIsPwd] = useState(false);
  const [isSoloParent, setIsSoloParent] = useState(false);
  const [isStudent, setIsStudent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!profileEditorVisible) return;
    setFullName(profile.fullName);
    setMobile(profile.mobile);
    setEmail(profile.email);
    setAddressLine(profile.addressLine);
    setHouseholdSize(String(profile.householdSize));
    setMonthlyIncome(
      profile.monthlyIncomeValue === null
        ? ''
        : String(profile.monthlyIncomeValue),
    );
    setEmployment(profile.employment);
    setSector(profile.sector);
    setValidId(profile.validId);
    setLanguagePreference(profile.languagePreference);
    setIsPwd(profile.isPwd);
    setIsSoloParent(profile.isSoloParent);
    setIsStudent(profile.isStudent);
    setError('');
  }, [profile, profileEditorVisible]);

  const handleSave = () => {
    if (!fullName.trim() || !mobile.trim()) {
      setError('Full name and mobile number are required.');
      return;
    }

    const parsedHousehold = Number(householdSize);
    if (!Number.isFinite(parsedHousehold) || parsedHousehold < 1) {
      setError('Household size must be at least 1.');
      return;
    }

    const normalizedIncome = monthlyIncome.replace(/[^0-9.]/g, '');
    const parsedIncome =
      normalizedIncome.trim() === '' ? null : Number(normalizedIncome);
    if (
      parsedIncome !== null &&
      (!Number.isFinite(parsedIncome) || parsedIncome < 0)
    ) {
      setError('Monthly income must be a valid amount.');
      return;
    }

    updateProfile({
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      addressLine: addressLine.trim(),
      householdSize: parsedHousehold,
      monthlyIncomeValue: parsedIncome,
      employment: employment.trim(),
      sector: sector.trim(),
      validId,
      languagePreference,
      isPwd,
      isSoloParent,
      isStudent,
    });
    closeProfileEditor();
  };

  const focusCopy = profileEditorFocus
    ? FOCUS_COPY[profileEditorFocus]
    : undefined;

  return (
    <Modal
      visible={profileEditorVisible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={closeProfileEditor}
    >
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.eyebrow}>PROFILE MANAGEMENT</Text>
            <Text style={styles.title}>Edit your details</Text>
          </View>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={closeProfileEditor}
            accessibilityLabel="Close profile editor"
          >
            <Ionicons name="close" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {focusCopy ? (
            <View style={styles.focusBanner}>
              <Ionicons
                name="sparkles"
                size={16}
                color={COLORS.goldDark}
              />
              <Text style={styles.focusBannerText}>{focusCopy}</Text>
            </View>
          ) : null}

          <Text style={styles.sectionTitle}>Personal information</Text>
          <View style={styles.card}>
            <Text style={styles.label}>Full name</Text>
            <View
              style={[
                styles.inputRow,
                profileEditorFocus === 'fullName' && styles.inputRowFocused,
              ]}
            >
              <Ionicons
                name="person-outline"
                size={17}
                color={COLORS.textMuted}
              />
              <TextInput
                style={styles.input}
                value={fullName}
                onChangeText={setFullName}
                placeholder="Full name"
                placeholderTextColor={COLORS.textMuted}
                autoFocus={profileEditorFocus === 'fullName'}
              />
            </View>

            <Text style={[styles.label, styles.labelSpaced]}>Mobile number</Text>
            <View
              style={[
                styles.inputRow,
                profileEditorFocus === 'mobile' && styles.inputRowFocused,
              ]}
            >
              <Ionicons name="call-outline" size={17} color={COLORS.textMuted} />
              <TextInput
                style={styles.input}
                value={mobile}
                onChangeText={setMobile}
                placeholder="+63 9XX XXX XXXX"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="phone-pad"
                autoFocus={profileEditorFocus === 'mobile'}
              />
            </View>

            <Text style={[styles.label, styles.labelSpaced]}>Email address</Text>
            <View
              style={[
                styles.inputRow,
                profileEditorFocus === 'email' && styles.inputRowFocused,
              ]}
            >
              <Ionicons
                name="mail-outline"
                size={17}
                color={COLORS.textMuted}
              />
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Email address"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoFocus={profileEditorFocus === 'email'}
              />
            </View>

            <Text style={[styles.label, styles.labelSpaced]}>Address</Text>
            <View
              style={[
                styles.inputRow,
                profileEditorFocus === 'addressLine' && styles.inputRowFocused,
              ]}
            >
              <Ionicons
                name="location-outline"
                size={17}
                color={COLORS.textMuted}
              />
              <TextInput
                style={styles.input}
                value={addressLine}
                onChangeText={setAddressLine}
                placeholder="Household address"
                placeholderTextColor={COLORS.textMuted}
                autoFocus={profileEditorFocus === 'addressLine'}
              />
            </View>
          </View>

          <Text style={styles.sectionTitle}>Household & income</Text>
          <View style={styles.card}>
            <Text style={styles.label}>Household size</Text>
            <View
              style={[
                styles.inputRow,
                profileEditorFocus === 'householdSize' && styles.inputRowFocused,
              ]}
            >
              <Ionicons
                name="people-outline"
                size={17}
                color={COLORS.textMuted}
              />
              <TextInput
                style={styles.input}
                value={householdSize}
                onChangeText={setHouseholdSize}
                placeholder="Number of household members"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="number-pad"
                autoFocus={profileEditorFocus === 'householdSize'}
              />
            </View>

            <Text style={[styles.label, styles.labelSpaced]}>
              Monthly household income
            </Text>
            <View
              style={[
                styles.inputRow,
                profileEditorFocus === 'monthlyIncome' && styles.inputRowFocused,
              ]}
            >
              <Text style={styles.pesoPrefix}>₱</Text>
              <TextInput
                style={styles.input}
                value={monthlyIncome}
                onChangeText={setMonthlyIncome}
                placeholder="e.g. 12500"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="number-pad"
                autoFocus={profileEditorFocus === 'monthlyIncome'}
              />
            </View>
            <Text style={styles.helperText}>
              Used by the rule engine to evaluate income requirements. Leave
              blank if not yet available.
            </Text>

            <Text style={[styles.label, styles.labelSpaced]}>Employment</Text>
            <View
              style={[
                styles.inputRow,
                profileEditorFocus === 'employment' && styles.inputRowFocused,
              ]}
            >
              <Ionicons
                name="briefcase-outline"
                size={17}
                color={COLORS.textMuted}
              />
              <TextInput
                style={styles.input}
                value={employment}
                onChangeText={setEmployment}
                placeholder="Employment or livelihood"
                placeholderTextColor={COLORS.textMuted}
                autoFocus={profileEditorFocus === 'employment'}
              />
            </View>

            <Text style={[styles.label, styles.labelSpaced]}>Sector</Text>
            <View
              style={[
                styles.inputRow,
                profileEditorFocus === 'sector' && styles.inputRowFocused,
              ]}
            >
              <Ionicons
                name="ribbon-outline"
                size={17}
                color={COLORS.textMuted}
              />
              <TextInput
                style={styles.input}
                value={sector}
                onChangeText={setSector}
                placeholder="e.g. Student • Low-income household"
                placeholderTextColor={COLORS.textMuted}
                autoFocus={profileEditorFocus === 'sector'}
              />
            </View>
          </View>

          <Text style={styles.sectionTitle}>Program declarations</Text>
          <View style={styles.card}>
            <Text style={styles.helperText}>
              These declarations help the rule engine identify the right
              programs. Supporting documents are still required.
            </Text>
            <ToggleRow
              label="Currently enrolled student"
              description="Enables education assistance checks."
              value={isStudent}
              onChange={setIsStudent}
              highlighted={profileEditorFocus === 'isStudent'}
            />
            <ToggleRow
              label="Person with disability (PWD)"
              description="Enables PWD assistance checks."
              value={isPwd}
              onChange={setIsPwd}
              highlighted={profileEditorFocus === 'isPwd'}
            />
            <ToggleRow
              label="Solo parent"
              description="Enables solo parent welfare checks."
              value={isSoloParent}
              onChange={setIsSoloParent}
              highlighted={profileEditorFocus === 'isSoloParent'}
            />
          </View>

          <Text style={styles.sectionTitle}>Valid ID</Text>
          <View
            style={[
              styles.card,
              profileEditorFocus === 'validId' && styles.cardFocused,
            ]}
          >
            <View style={styles.chipWrap}>
              {ID_OPTIONS.map((option) => {
                const active = validId === option;
                return (
                  <TouchableOpacity
                    key={option}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => setValidId(option)}
                    activeOpacity={0.8}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: active }}
                  >
                    <Text
                      style={[styles.chipText, active && styles.chipTextActive]}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <Text style={styles.sectionTitle}>Language preference</Text>
          <View
            style={[
              styles.card,
              profileEditorFocus === 'languagePreference' && styles.cardFocused,
            ]}
          >
            <View style={styles.chipWrap}>
              {LANGUAGE_OPTIONS.map((option) => {
                const active = languagePreference === option;
                return (
                  <TouchableOpacity
                    key={option}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => setLanguagePreference(option)}
                    activeOpacity={0.8}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: active }}
                  >
                    <Text
                      style={[styles.chipText, active && styles.chipTextActive]}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
            activeOpacity={0.85}
          >
            <Ionicons name="checkmark" size={18} color={COLORS.white} />
            <Text style={styles.saveButtonText}>Save Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={closeProfileEditor}
            activeOpacity={0.8}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.screenX,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerText: {
    flex: 1,
  },
  eyebrow: {
    ...TYPOGRAPHY.eyebrow,
    color: COLORS.primary,
    marginBottom: 2,
  },
  title: {
    ...TYPOGRAPHY.sectionTitle,
    color: COLORS.textPrimary,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: SPACING.screenX,
    paddingTop: SPACING.base,
    paddingBottom: SPACING.xl,
  },
  focusBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    backgroundColor: COLORS.goldLight,
    borderRadius: RADII.md,
    padding: SPACING.md,
    marginBottom: SPACING.base,
  },
  focusBannerText: {
    flex: 1,
    fontSize: 12.5,
    lineHeight: 18,
    color: COLORS.goldDark,
    fontWeight: '600',
  },
  sectionTitle: {
    ...TYPOGRAPHY.sectionTitle,
    color: COLORS.textPrimary,
    marginTop: SPACING.sectionGap,
    marginBottom: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.cardPad,
  },
  cardFocused: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
  },
  label: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  labelSpaced: {
    marginTop: SPACING.base,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.background,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    minHeight: 52,
  },
  inputRowFocused: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
    backgroundColor: COLORS.primaryLight,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textPrimary,
    paddingVertical: SPACING.md,
  },
  pesoPrefix: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  helperText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginTop: SPACING.sm,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
    minHeight: 52,
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: SPACING.sm,
  },
  toggleRowFocused: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.sm,
    borderTopColor: 'transparent',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: COLORS.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkboxOn: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  toggleBody: {
    flex: 1,
  },
  toggleLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  toggleDescription: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  chip: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  chipActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  chipTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  error: {
    ...TYPOGRAPHY.caption,
    color: COLORS.crimson,
    marginTop: SPACING.base,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    minHeight: 52,
    borderRadius: RADII.md,
    backgroundColor: COLORS.primary,
    marginTop: SPACING.sectionGap,
  },
  saveButtonText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.white,
  },
  cancelButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.sm,
  },
  cancelButtonText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
});
