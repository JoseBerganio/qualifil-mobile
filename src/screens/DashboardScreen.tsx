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
import { ProgramHeroContainer } from '../components/ProgramHeroContainer';
import { DashboardHistorySection } from '../components/DashboardHistorySection';
import { PrototypeDialog } from '../components/PrototypeDialog';
import { COLORS, RADII, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { RESIDENCY_META } from '../theme/status';
import { usePrototype } from '../context/PrototypeContext';

export const DashboardScreen: React.FC = () => {
  const { profile, programs, historyItems, openProgram, setTab } = usePrototype();
  const residency = RESIDENCY_META[profile.residencyStatus];
  const firstName = profile.fullName.split(' ')[0];
  const [notificationsVisible, setNotificationsVisible] = useState(false);
  const latest = historyItems[0];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <LogoCircle size="compact" />

          <View style={styles.headerText}>
            <View style={styles.locationRow}>
              <Ionicons
                name="shield-checkmark"
                size={13}
                color={COLORS.primary}
              />
              <Text style={styles.locationText} numberOfLines={1}>
                {profile.barangay} • {residency.label}
              </Text>
            </View>
            <Text style={styles.greeting}>Kumusta, {firstName}</Text>
          </View>

          <TouchableOpacity
            style={styles.bellButton}
            activeOpacity={0.8}
            onPress={() => setNotificationsVisible(true)}
            accessibilityLabel="Open notifications"
          >
            <Ionicons
              name="notifications-outline"
              size={20}
              color={COLORS.textPrimary}
            />
            {historyItems.length > 0 ? <View style={styles.alertDot} /> : null}
          </TouchableOpacity>
        </View>

        <ProgramHeroContainer
          programs={programs}
          onSelectProgram={(program) => openProgram(program.id)}
          onSeeAll={() => setTab('Programs')}
        />

        {profile.profileCompleteness < 100 ? (
          <TouchableOpacity
            style={styles.profileNudge}
            onPress={() => setTab('Profile')}
            activeOpacity={0.85}
            accessibilityLabel="Complete your profile"
          >
            <View style={styles.profileNudgeIcon}>
              <Ionicons
                name="person-circle-outline"
                size={22}
                color={COLORS.primary}
              />
            </View>
            <View style={styles.profileNudgeText}>
              <Text style={styles.profileNudgeTitle}>
                Complete your profile
              </Text>
              <Text style={styles.profileNudgeBody}>
                {profile.missingFieldHint}
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        ) : null}

        <DashboardHistorySection
          items={historyItems}
          onViewAll={() => setTab('History')}
          onSelectItem={() => setTab('History')}
        />
      </ScrollView>

      <PrototypeDialog
        visible={notificationsVisible}
        title="Notifications"
        message={
          latest
            ? `${latest.programTitle}: ${latest.statusLabel}.`
            : 'No notifications yet. Browse programs to get started.'
        }
        confirmLabel="Got it"
        onConfirm={() => setNotificationsVisible(false)}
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.screenX,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.base,
  },
  headerText: {
    flex: 1,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 2,
  },
  locationText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.primary,
    flex: 1,
  },
  greeting: {
    fontSize: 21,
    fontWeight: '800',
    letterSpacing: -0.4,
    color: COLORS.textPrimary,
  },
  bellButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileNudge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginHorizontal: SPACING.screenX,
    marginTop: SPACING.sectionGap,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.primarySoft,
    padding: SPACING.base,
  },
  profileNudgeIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileNudgeText: {
    flex: 1,
  },
  profileNudgeTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  profileNudgeBody: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  alertDot: {
    position: 'absolute',
    top: 11,
    right: 11,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.crimson,
  },
});
