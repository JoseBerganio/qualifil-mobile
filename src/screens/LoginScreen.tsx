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

const RESIDENT_ACCOUNT = {
  name: 'Jose Berganio',
  email: 'jose.berganio@example.ph',
  mobile: '+63 995 242 2321',
  password: 'qualifil123',
};

interface Props {
  onGoToSignUp: () => void;
}

export const LoginScreen: React.FC<Props> = ({ onGoToSignUp }) => {
  const { login } = usePrototype();
  const [identifier, setIdentifier] = useState(RESIDENT_ACCOUNT.email);
  const [password, setPassword] = useState(RESIDENT_ACCOUNT.password);
  const [error, setError] = useState('');

  const fillResidentAccount = () => {
    setIdentifier(RESIDENT_ACCOUNT.email);
    setPassword(RESIDENT_ACCOUNT.password);
    setError('');
  };

  const handleLogin = () => {
    const normalized = identifier.trim().toLowerCase();
    const allowedIdentifiers = [
      RESIDENT_ACCOUNT.email.toLowerCase(),
      RESIDENT_ACCOUNT.mobile.toLowerCase(),
      '09952422321',
    ];

    if (!normalized || !password.trim()) {
      setError('Enter the resident email or mobile number and password.');
      return;
    }
    if (!allowedIdentifiers.includes(normalized)) {
      setError('Sign in with the Jose Berganio resident account shown below.');
      return;
    }
    if (password !== RESIDENT_ACCOUNT.password) {
      setError('Check the password for the Jose Berganio resident account.');
      return;
    }

    setError('');
    login();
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
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>
              Sign in to check your assistance programs and applications.
            </Text>
          </View>

          <View style={styles.accountCard}>
            <View style={styles.accountIcon}>
              <Ionicons name="person" size={20} color={COLORS.primary} />
            </View>
            <View style={styles.accountText}>
              <Text style={styles.accountName}>{RESIDENT_ACCOUNT.name}</Text>
              <Text style={styles.accountMeta}>
                Brgy. Hawaiian • CSWDO Silay
              </Text>
            </View>
            <View style={styles.verifiedPill}>
              <View style={styles.verifiedDot} />
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.accountFill}
            onPress={fillResidentAccount}
            activeOpacity={0.7}
          >
            <Ionicons
              name="refresh-outline"
              size={14}
              color={COLORS.primary}
            />
            <Text style={styles.accountFillText}>
              Use Jose Berganio account
            </Text>
          </TouchableOpacity>

          <View style={styles.card}>
            <Text style={styles.label}>Mobile number or email</Text>
            <View style={styles.inputRow}>
              <Ionicons
                name="person-outline"
                size={18}
                color={COLORS.textMuted}
              />
              <TextInput
                style={styles.input}
                value={identifier}
                onChangeText={setIdentifier}
                placeholder="jose.berganio@example.ph"
                placeholderTextColor={COLORS.textMuted}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                returnKeyType="next"
              />
            </View>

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
                placeholder="Enter your password"
                placeholderTextColor={COLORS.textMuted}
                secureTextEntry
                returnKeyType="done"
                onSubmitEditing={handleLogin}
              />
            </View>

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleLogin}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryButtonText}>Sign In</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onGoToSignUp}
              style={styles.secondaryLink}
              activeOpacity={0.7}
            >
              <Text style={styles.secondaryText}>
                New here?{' '}
                <Text style={styles.secondaryStrong}>Create an account</Text>
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.privacyNote}>
            <Ionicons
              name="shield-checkmark-outline"
              size={15}
              color={COLORS.primary}
            />
            <Text style={styles.privacyText}>
              Your details are protected under the Data Privacy Act and linked
              to Brgy. Hawaiian residency records.
            </Text>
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
    paddingTop: 48,
    paddingBottom: SPACING.bottomSafe,
    flexGrow: 1,
  },
  brandBlock: {
    alignItems: 'center',
    marginBottom: SPACING.sectionGap,
  },
  title: {
    ...TYPOGRAPHY.heroTitle,
    color: COLORS.textPrimary,
    marginTop: SPACING.base,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
    maxWidth: 300,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.hero,
    padding: SPACING.base,
  },
  accountIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accountText: {
    flex: 1,
  },
  accountName: {
    ...TYPOGRAPHY.cardTitle,
    color: COLORS.white,
  },
  accountMeta: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primarySoft,
    marginTop: 2,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.white,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  verifiedDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.success,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.success,
  },
  accountFill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    minHeight: 44,
    marginBottom: SPACING.sm,
  },
  accountFillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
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
  privacyNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADII.md,
    padding: SPACING.md,
    marginTop: SPACING.sectionGap,
  },
  privacyText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textPrimary,
    flex: 1,
  },
});
