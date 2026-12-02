import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LogoCircle } from '../components/LogoCircle';
import { PrototypeDialog } from '../components/PrototypeDialog';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { RESIDENCY_META } from '../theme/status';
import { ResidencyStatus } from '../types/prototype';
import { usePrototype } from '../context/PrototypeContext';

const RESIDENCY_PREVIEWS: ResidencyStatus[] = [
  'VERIFIED',
  'PENDING_REVIEW',
  'NEEDS_CORRECTION',
  'UNVERIFIED',
  'REJECTED',
];

interface DetailRowProps {
  label: string;
  value: string;
  last?: boolean;
}

const DetailRow: React.FC<DetailRowProps> = ({ label, value, last }) => (
  <View style={[styles.detailRow, last && styles.detailRowLast]}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={styles.detailValue}>{value}</Text>
  </View>
);

export const ProfileScreen: React.FC = () => {
  const { profile, setResidencyStatus, logout } = usePrototype();
  const residency = RESIDENCY_META[profile.residencyStatus];
  const [logoutVisible, setLogoutVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>RESIDENT ACCOUNT</Text>
          <Text style={styles.title}>My Profile</Text>
          <Text style={styles.subtitle}>
            Keep your details updated so eligibility checks stay accurate.
          </Text>
        </View>

        <View style={styles.identityCard}>
          <LogoCircle size="compact" />
          <View style={styles.identityText}>
            <Text style={styles.name}>{profile.fullName}</Text>
            <Text style={styles.identityMeta}>
              {profile.barangay} • {profile.lgu}
            </Text>
            <View
              style={[
                styles.residencyPill,
                { backgroundColor: residency.backgroundColor },
              ]}
            >
              <View
                style={[
                  styles.residencyDot,
                  { backgroundColor: residency.dotColor },
                ]}
              />
              <Text style={[styles.residencyText, { color: residency.color }]}>
                {residency.label}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Residency Verification</Text>
          <View style={styles.card}>
            <View style={styles.residencyHeader}>
              <View
                style={[
                  styles.bigBadge,
                  { backgroundColor: residency.backgroundColor },
                ]}
              >
                <Ionicons
                  name="shield-checkmark"
                  size={22}
                  color={residency.color}
                />
              </View>
              <View style={styles.residencyHeaderText}>
                <Text style={[styles.residencyState, { color: residency.color }]}>
                  {residency.label}
                </Text>
                <Text style={styles.residencyRemark}>
                  {profile.residencyRemark}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.previewLabel}>
              Preview residency state (prototype)
            </Text>
            <View style={styles.previewWrap}>
              {RESIDENCY_PREVIEWS.map((status) => {
                const active = profile.residencyStatus === status;
                const meta = RESIDENCY_META[status];
                return (
                  <TouchableOpacity
                    key={status}
                    style={[
                      styles.previewChip,
                      active && {
                        backgroundColor: meta.backgroundColor,
                        borderColor: meta.dotColor,
                      },
                    ]}
                    onPress={() => setResidencyStatus(status)}
                    activeOpacity={0.8}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                  >
                    <Text
                      style={[
                        styles.previewChipText,
                        active && { color: meta.color },
                      ]}
                    >
                      {meta.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Details</Text>
          <View style={styles.card}>
            <DetailRow label="Birthdate" value={profile.birthdate} />
            <DetailRow label="Age" value={`${profile.age} years old`} />
            <DetailRow label="Sex" value={profile.sex} />
            <DetailRow label="Civil status" value={profile.civilStatus} />
            <DetailRow label="Mobile" value={profile.mobile} />
            <DetailRow label="Email" value={profile.email} />
            <DetailRow label="Address" value={profile.addressLine} />
            <DetailRow label="Valid ID" value={profile.validId} last />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Household & Socio-Economic</Text>
          <View style={styles.card}>
            <DetailRow
              label="Household size"
              value={`${profile.householdSize} members`}
            />
            <DetailRow label="Monthly income" value={profile.monthlyIncome} />
            <DetailRow label="Employment" value={profile.employment} />
            <DetailRow label="Sector" value={profile.sector} last />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile Completeness</Text>
          <View style={styles.card}>
            <View style={styles.completenessRow}>
              <Text style={styles.completenessHint}>
                {profile.missingFieldHint}
              </Text>
              <Text style={styles.completenessValue}>
                {profile.profileCompleteness}%
              </Text>
            </View>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${profile.profileCompleteness}%` },
                ]}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.card}>
            <DetailRow
              label="App language"
              value={profile.languagePreference}
            />
            <DetailRow
              label="Guidance languages"
              value="English • Tagalog • Hiligaynon"
              last
            />
          </View>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => setLogoutVisible(true)}
          activeOpacity={0.85}
          accessibilityLabel="Log out of the prototype"
        >
          <Ionicons name="log-out-outline" size={19} color={COLORS.crimson} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>

      <PrototypeDialog
        visible={logoutVisible}
        title="Log out?"
        message="You will return to the sign-in screen. Your prototype data stays in memory."
        confirmLabel="Log Out"
        cancelLabel="Cancel"
        destructive
        onConfirm={() => {
          setLogoutVisible(false);
          logout();
        }}
        onCancel={() => setLogoutVisible(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: SPACING.bottomSafe,
  },
  header: {
    paddingHorizontal: SPACING.screenX,
    paddingTop: SPACING.base,
    paddingBottom: SPACING.sectionGap,
  },
  eyebrow: {
    ...TYPOGRAPHY.eyebrow,
    color: COLORS.primary,
    marginBottom: 2,
  },
  title: {
    ...TYPOGRAPHY.screenTitle,
    color: COLORS.textPrimary,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
  },
  identityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.base,
    marginHorizontal: SPACING.screenX,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.hero,
    padding: SPACING.cardPad,
    ...SHADOWS.hero,
  },
  identityText: {
    flex: 1,
  },
  name: {
    ...TYPOGRAPHY.sectionTitle,
    color: COLORS.white,
  },
  identityMeta: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primarySoft,
    marginTop: 2,
  },
  residencyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADII.pill,
    marginTop: SPACING.sm,
  },
  residencyDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  residencyText: {
    fontSize: 10.5,
    fontWeight: '700',
  },
  section: {
    marginHorizontal: SPACING.screenX,
    marginTop: SPACING.sectionGap,
  },
  sectionTitle: {
    ...TYPOGRAPHY.sectionTitle,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.cardPad,
    ...SHADOWS.card,
  },
  residencyHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  bigBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  residencyHeaderText: {
    flex: 1,
  },
  residencyState: {
    ...TYPOGRAPHY.cardTitle,
  },
  residencyRemark: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.base,
  },
  previewLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginBottom: SPACING.sm,
  },
  previewWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  previewChip: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  previewChipText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.base,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  detailRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  detailLabel: {
    fontSize: 12.5,
    color: COLORS.textMuted,
    fontWeight: '600',
    flex: 1,
  },
  detailValue: {
    fontSize: 13,
    color: COLORS.textPrimary,
    fontWeight: '600',
    textAlign: 'right',
    flex: 1.4,
  },
  completenessRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  completenessHint: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    flex: 1,
  },
  completenessValue: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.primary,
  },
  progressTrack: {
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.primaryLight,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    minHeight: 52,
    marginHorizontal: SPACING.screenX,
    marginTop: SPACING.sectionGap,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.crimson,
    backgroundColor: COLORS.surface,
  },
  logoutText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.crimson,
  },
});
