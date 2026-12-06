import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LogoCircle } from '../components/LogoCircle';
import { COLORS, RADII, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { usePrototype } from '../context/PrototypeContext';

const BARANGAY = 'Brgy. Hawaiian';

interface Props {
  onGoToLogin: () => void;
}

export const SignUpScreen: React.FC<Props> = ({ onGoToLogin }) => {
  const { signUp } = usePrototype();
  const [fullName, setFullName] = useState('Jose Berganio');
  const [mobile, setMobile] = useState('+63 995 242 2321');
  const [password, setPassword] = useState('qualifil123');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');

  const handleCreateAccount = () => {
    if (!fullName.trim() || !mobile.trim() || !password.trim()) {
      setError('Complete your name, mobile number, and password.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Use a password with at least 6 characters.');
      return;
    }
    if (!consent) {
      setError('Please agree to the Data Privacy Act consent to continue.');
      return;
    }
    setError('');
    signUp({ fullName, barangay: BARANGAY, mobile });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brandBlock}>
            <LogoCircle size="large" />
            <Text style={styles.title}>Create Your Account</Text>
            <Text style={styles.subtitle}>
              Register as a resident of Brgy. Hawaiian and start checking
              CSWDO Silay assistance programs.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Full name</Text>
            <View style={styles.inputRow}>
              <Ionicons
                name="person-outline"
                size={18}
                color={COLORS.textMuted}
              />
              <TextInput
                style={styles.input}
                value={fullName}
                onChangeText={setFullName}
                placeholder="Jose Berganio"
                placeholderTextColor={COLORS.textMuted}
                autoCapitalize="words"
                returnKeyType="next"
              />
            </View>

            <Text style={[styles.label, styles.labelSpaced]}>Mobile number</Text>
            <View style={styles.inputRow}>
              <Ionicons
                name="call-outline"
                size={18}
                color={COLORS.textMuted}
              />
              <TextInput
                style={styles.input}
                value={mobile}
                onChangeText={setMobile}
                placeholder="+63 995 242 2321"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="phone-pad"
                returnKeyType="next"
              />
            </View>

            <Text style={[styles.label, styles.labelSpaced]}>Barangay</Text>
            <View style={styles.barangayCard}>
              <View style={styles.barangayIcon}>
                <Ionicons
                  name="location"
                  size={18}
                  color={COLORS.primary}
                />
              </View>
              <View style={styles.barangayText}>
                <Text style={styles.barangayName}>{BARANGAY}</Text>
                <Text style={styles.barangayMeta}>Silay City, Negros Occidental</Text>
              </View>
              <Ionicons
                name="checkmark-circle"
                size={22}
                color={COLORS.primary}
              />
            </View>
            <Text style={styles.helperText}>
              All resident accounts are registered under Brgy. Hawaiian. The
              barangay will verify your residency after registration.
            </Text>

            <Text style={[styles.label, styles.labelSpaced]}>Password</Text>
            <View style={styles.inputRow}>
              <Ionicons
                name="lock-closed-outline"
                size={18}
                color={COLORS.textMuted}
              />
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="At least 6 characters"
                placeholderTextColor={COLORS.textMuted}
                secureTextEntry
                returnKeyType="done"
              />
            </View>

            <TouchableOpacity
              style={styles.consentRow}
              onPress={() => setConsent((current) => !current)}
              activeOpacity={0.8}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: consent }}
            >
              <View style={[styles.checkbox, consent && styles.checkboxOn]}>
                {consent ? (
                  <Ionicons name="checkmark" size={14} color={COLORS.white} />
                ) : null}
              </View>
              <Text style={styles.consentText}>
                I agree to the Data Privacy Act consent and confirm that my
                details are accurate.
              </Text>
            </TouchableOpacity>

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleCreateAccount}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryButtonText}>Create Account</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onGoToLogin}
              style={styles.secondaryLink}
              activeOpacity={0.7}
            >
              <Text style={styles.secondaryText}>
                Already registered?{' '}
                <Text style={styles.secondaryStrong}>Sign in</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: SPACING.screenX,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.bottomSafe,
  },
  brandBlock: {
    alignItems: 'center',
    marginBottom: SPACING.sectionGap,
  },
  title: {
    ...TYPOGRAPHY.heroTitle,
    color: COLORS.textPrimary,
    marginTop: SPACING.base,
    textAlign: 'center',
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
    maxWidth: 310,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.hero,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.cardPad,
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
  input: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textPrimary,
    paddingVertical: SPACING.md,
  },
  barangayCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.primarySoft,
    padding: SPACING.md,
    minHeight: 60,
  },
  barangayIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  barangayText: {
    flex: 1,
  },
  barangayName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  barangayMeta: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  helperText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginTop: SPACING.sm,
  },
  consentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
    marginTop: SPACING.base,
    minHeight: 44,
    paddingVertical: 4,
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
  consentText: {
    flex: 1,
    fontSize: 12.5,
    lineHeight: 18,
    color: COLORS.textSecondary,
  },
  error: {
    ...TYPOGRAPHY.caption,
    color: COLORS.crimson,
    marginTop: SPACING.md,
  },
  primaryButton: {
    minHeight: 52,
    borderRadius: RADII.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.sectionGap,
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.white,
  },
  secondaryLink: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.sm,
  },
  secondaryText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  secondaryStrong: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});
