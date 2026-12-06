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
import { usePrototype } from '../context/PrototypeContext';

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

interface QuickActionProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  hint: string;
  onPress: () => void;
}

const QuickAction: React.FC<QuickActionProps> = ({
  icon,
  label,
  hint,
  onPress,
}) => (
  <TouchableOpacity
    style={styles.quickAction}
    onPress={onPress}
    activeOpacity={0.85}
    accessibilityLabel={label}
  >
    <View style={styles.quickActionIcon}>
      <Ionicons name={icon} size={19} color={COLORS.primary} />
    </View>
    <Text style={styles.quickActionLabel}>{label}</Text>
    <Text style={styles.quickActionHint}>{hint}</Text>
  </TouchableOpacity>
);

export const ProfileScreen: React.FC = () => {
  const { profile, openProfileEditor, requestResidencyReview, logout } =
    usePrototype();
  const residency = RESIDENCY_META[profile.residencyStatus];
  const [logoutVisible, setLogoutVisible] = useState(false);

  const checklist = [
    { label: 'Full name', done: profile.fullName.trim().length > 0 },
    { label: 'Mobile number', done: profile.mobile.trim().length > 0 },
    { label: 'Email address', done: profile.email.trim().length > 0 },
    { label: 'Home address', done: profile.addressLine.trim().length > 0 },
    { label: 'Household size', done: profile.householdSize > 0 },
    {
      label: 'Monthly income',
      done: profile.monthlyIncomeValue !== null,
    },
    { label: 'Valid ID', done: profile.validId.trim().length > 0 },
    {
      label: 'Language preference',
      done: profile.languagePreference.trim().length > 0,
    },
  ];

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
            Manage your identity, household details, and residency so
            eligibility checks stay accurate.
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
          <TouchableOpacity
            style={styles.editPill}
            onPress={() => openProfileEditor()}
            activeOpacity={0.85}
            accessibilityLabel="Edit profile"
          >
            <Ionicons name="create-outline" size={15} color={COLORS.white} />
            <Text style={styles.editPillText}>Edit</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Manage Profile</Text>
          <View style={styles.quickGrid}>
            <QuickAction
              icon="person-outline"
              label="Personal info"
              hint="Name, contact, address"
              onPress={() => openProfileEditor('fullName')}
            />
            <QuickAction
              icon="people-outline"
              label="Household & income"
              hint="Size and monthly income"
              onPress={() => openProfileEditor('householdSize')}
            />
            <QuickAction
              icon="ribbon-outline"
              label="Program declarations"
              hint="Student, PWD, solo parent"
              onPress={() => openProfileEditor('isPwd')}
            />
            <QuickAction
              icon="card-outline"
              label="Valid ID & language"
              hint="Presented ID and app language"
              onPress={() => openProfileEditor('validId')}
            />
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
                <Text
                  style={[styles.residencyState, { color: residency.color }]}
                >
                  {residency.label}
                </Text>
                <Text style={styles.residencyRemark}>
                  {profile.residencyRemark}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.helperText}>
              Residency is verified by {profile.barangay}. If you changed
              address or your details need review, request a re-verification.
            </Text>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={requestResidencyReview}
              activeOpacity={0.85}
              accessibilityLabel="Request residency re-verification"
            >
              <Ionicons
                name="refresh-outline"
                size={17}
                color={COLORS.primary}
              />
              <Text style={styles.secondaryButtonText}>
                Request residency re-verification
              </Text>
            </TouchableOpacity>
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

            <View style={styles.checklist}>
              {checklist.map((item) => (
                <View key={item.label} style={styles.checkRow}>
                  <Ionicons
                    name={item.done ? 'checkmark-circle' : 'ellipse-outline'}
                    size={18}
                    color={item.done ? COLORS.success : COLORS.textMuted}
                  />
                  <Text
                    style={[
                      styles.checkLabel,
                      item.done && styles.checkLabelDone,
                    ]}
                  >
                    {item.label}
                  </Text>
                  {!item.done ? (
                    <TouchableOpacity
                      onPress={() => openProfileEditor()}
                      hitSlop={8}
                      accessibilityLabel={`Add ${item.label}`}
                    >
                      <Text style={styles.checkAdd}>Add</Text>
                    </TouchableOpacity>
                  ) : null}
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, styles.sectionTitleInline]}>
              Personal Details
            </Text>
            <TouchableOpacity
              onPress={() => openProfileEditor('fullName')}
              hitSlop={8}
              accessibilityLabel="Edit personal details"
            >
              <Text style={styles.sectionLink}>Edit</Text>
            </TouchableOpacity>
          </View>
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
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, styles.sectionTitleInline]}>
              Household & Socio-Economic
            </Text>
            <TouchableOpacity
              onPress={() => openProfileEditor('householdSize')}
              hitSlop={8}
              accessibilityLabel="Edit household details"
            >
              <Text style={styles.sectionLink}>Edit</Text>
            </TouchableOpacity>
          </View>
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
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, styles.sectionTitleInline]}>
              Preferences
            </Text>
            <TouchableOpacity
              onPress={() => openProfileEditor('languagePreference')}
              hitSlop={8}
              accessibilityLabel="Edit language preference"
            >
              <Text style={styles.sectionLink}>Edit</Text>
            </TouchableOpacity>
          </View>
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
          accessibilityLabel="Log out"
        >
          <Ionicons name="log-out-outline" size={19} color={COLORS.crimson} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>

      <PrototypeDialog
        visible={logoutVisible}
        title="Log out?"
        message="You will return to the sign-in screen. Your saved details stay on this device."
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
  editPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minHeight: 36,
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.primaryDark,
  },
  editPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.white,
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
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  sectionTitleInline: {
    marginBottom: 0,
  },
  sectionLink: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.primary,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.cardPad,
    ...SHADOWS.card,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  quickAction: {
    width: '47.5%',
    flexGrow: 1,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.base,
  },
  quickActionIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  quickActionLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  quickActionHint: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginTop: 2,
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
  helperText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    minHeight: 48,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
    marginTop: SPACING.base,
  },
  secondaryButtonText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.primary,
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
  checklist: {
    marginTop: SPACING.base,
    gap: SPACING.sm,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    minHeight: 32,
  },
  checkLabel: {
    flex: 1,
    fontSize: 12.5,
    color: COLORS.textSecondary,
  },
  checkLabelDone: {
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  checkAdd: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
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
