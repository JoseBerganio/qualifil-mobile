import React from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { usePrototype } from '../context/PrototypeContext';

export const SubmissionSuccessModal: React.FC = () => {
  const {
    successVisible,
    lastReference,
    lastSubmittedProgramTitle,
    finishSubmission,
  } = usePrototype();

  if (!successVisible) return null;

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={() => finishSubmission('Home')}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.badgeOuter}>
            <View style={styles.badgeInner}>
              <Ionicons name="checkmark" size={34} color={COLORS.white} />
            </View>
          </View>

          <Text style={styles.title}>Application Submitted!</Text>
          <Text style={styles.subtitle}>
            {lastSubmittedProgramTitle} is now pending barangay review.
          </Text>

          <View style={styles.referenceBox}>
            <Text style={styles.referenceLabel}>REFERENCE NUMBER</Text>
            <Text style={styles.referenceValue}>{lastReference}</Text>
          </View>

          <Text style={styles.note}>
            Your application now appears in History. You will see status updates
            as the barangay and LGU review your case.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => finishSubmission('Home')}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Back to Dashboard</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => finishSubmission('History')}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryButtonText}>View in History</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.backdrop,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.screenX,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.hero,
    padding: SPACING.sectionGap,
    alignItems: 'center',
    ...SHADOWS.modal,
  },
  badgeOuter: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: COLORS.goldLight,
    borderWidth: 2,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.base,
  },
  badgeInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...TYPOGRAPHY.screenTitle,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
  },
  referenceBox: {
    width: '100%',
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADII.card,
    padding: SPACING.base,
    alignItems: 'center',
    marginTop: SPACING.sectionGap,
  },
  referenceLabel: {
    ...TYPOGRAPHY.eyebrow,
    color: COLORS.primary,
    marginBottom: 4,
  },
  referenceValue: {
    fontSize: 21,
    fontWeight: '800',
    letterSpacing: 0.6,
    color: COLORS.primary,
  },
  note: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.base,
  },
  primaryButton: {
    width: '100%',
    minHeight: 52,
    borderRadius: RADII.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.sectionGap,
  },
  primaryButtonText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.white,
  },
  secondaryButton: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.sm,
  },
  secondaryButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
});
