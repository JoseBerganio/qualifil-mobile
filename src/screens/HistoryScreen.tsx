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
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { STAGE_META, STAGE_ORDER } from '../theme/status';
import { ApplicationStage } from '../types/prototype';
import { usePrototype } from '../context/PrototypeContext';

const STAGE_LABELS: Record<ApplicationStage, string> = {
  SUBMITTED: 'Submitted',
  BRGY_CLEARED: 'Barangay Review',
  LGU_SELECTED: 'LGU Selection',
  DISTRIBUTED: 'Distribution',
};

const STAGE_HINTS: Record<ApplicationStage, string> = {
  SUBMITTED: 'Application received and waiting for barangay review.',
  BRGY_CLEARED: 'Barangay cleared the documents and forwarded the case.',
  LGU_SELECTED: 'LGU selected the applicant for the program.',
  DISTRIBUTED: 'Assistance released and recorded by the LGU.',
};

export const HistoryScreen: React.FC = () => {
  const { historyItems } = usePrototype();
  const [expandedId, setExpandedId] = useState<string | null>(
    historyItems[0]?.id ?? null,
  );

  const inReview = historyItems.filter(
    (item) => item.stage !== 'DISTRIBUTED',
  ).length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>TRACK YOUR CASES</Text>
          <Text style={styles.title}>My Applications</Text>
          <Text style={styles.subtitle}>
            {historyItems.length} total application
            {historyItems.length === 1 ? '' : 's'} • {inReview} still in review
          </Text>
        </View>

        {historyItems.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No applications yet</Text>
            <Text style={styles.emptyText}>
              Submit your first application from the Home tab to see it here.
            </Text>
          </View>
        ) : (
          historyItems.map((item) => {
            const stage = STAGE_META[item.stage];
            const expanded = expandedId === item.id;
            const currentIndex = STAGE_ORDER.indexOf(item.stage);

            return (
              <View key={item.id} style={styles.card}>
                <TouchableOpacity
                  style={styles.cardHeader}
                  activeOpacity={0.85}
                  onPress={() => setExpandedId(expanded ? null : item.id)}
                  accessibilityLabel={`${expanded ? 'Collapse' : 'Expand'} ${item.programTitle}`}
                >
                  <View style={styles.cardHeaderText}>
                    <View style={styles.refRow}>
                      <View style={styles.refPill}>
                        <Text style={styles.refText}>{item.referenceNo}</Text>
                      </View>
                      <View
                        style={[
                          styles.stagePill,
                          { backgroundColor: stage.backgroundColor },
                        ]}
                      >
                        <View
                          style={[
                            styles.stageDot,
                            { backgroundColor: stage.dotColor },
                          ]}
                        />
                        <Text style={[styles.stageText, { color: stage.color }]}>
                          {stage.label}
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.cardTitle}>{item.programTitle}</Text>
                    <Text style={styles.cardMeta}>
                      {item.agency} • {item.submittedDate} •{' '}
                      {item.documentCount} document
                      {item.documentCount === 1 ? '' : 's'}
                    </Text>
                  </View>

                  <Ionicons
                    name={expanded ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={COLORS.textMuted}
                  />
                </TouchableOpacity>

                {expanded ? (
                  <View style={styles.detail}>
                    <View style={styles.noteBox}>
                      <Ionicons
                        name="information-circle-outline"
                        size={16}
                        color={COLORS.primary}
                      />
                      <Text style={styles.noteText}>{item.note}</Text>
                    </View>

                    <Text style={styles.timelineTitle}>Stage Timeline</Text>

                    {STAGE_ORDER.map((stageKey, index) => {
                      const reached = index <= currentIndex;
                      const current = index === currentIndex;
                      const meta = STAGE_META[stageKey];
                      const dotColor = current
                        ? meta.dotColor
                        : reached
                          ? COLORS.primary
                          : COLORS.border;
                      const isLast = index === STAGE_ORDER.length - 1;

                      return (
                        <View key={stageKey} style={styles.timelineRow}>
                          <View style={styles.timelineRail}>
                            <View
                              style={[
                                styles.timelineDot,
                                {
                                  backgroundColor: reached
                                    ? dotColor
                                    : COLORS.surface,
                                  borderColor: dotColor,
                                },
                              ]}
                            />
                            {!isLast ? (
                              <View
                                style={[
                                  styles.timelineLine,
                                  {
                                    backgroundColor:
                                      index < currentIndex
                                        ? COLORS.primary
                                        : COLORS.border,
                                  },
                                ]}
                              />
                            ) : null}
                          </View>

                          <View style={styles.timelineBody}>
                            <Text
                              style={[
                                styles.timelineLabel,
                                reached && styles.timelineLabelReached,
                                current && { color: meta.color },
                              ]}
                            >
                              {STAGE_LABELS[stageKey]}
                            </Text>
                            <Text style={styles.timelineHint}>
                              {STAGE_HINTS[stageKey]}
                            </Text>
                          </View>
                        </View>
                      );
                    })}
                  </View>
                ) : null}
              </View>
            );
          })
        )}
      </ScrollView>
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
  card: {
    marginHorizontal: SPACING.screenX,
    marginBottom: SPACING.base,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 18,
    ...SHADOWS.card,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  cardHeaderText: {
    flex: 1,
  },
  refRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  refPill: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  refText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  stagePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  stageDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  stageText: {
    fontSize: 10.5,
    fontWeight: '700',
  },
  cardTitle: {
    ...TYPOGRAPHY.cardTitle,
    color: COLORS.textPrimary,
  },
  cardMeta: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  detail: {
    marginTop: SPACING.base,
    paddingTop: SPACING.base,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  noteBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADII.md,
    padding: SPACING.md,
  },
  noteText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textPrimary,
    flex: 1,
  },
  timelineTitle: {
    ...TYPOGRAPHY.eyebrow,
    color: COLORS.textMuted,
    marginTop: SPACING.base,
    marginBottom: SPACING.md,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    minHeight: 62,
  },
  timelineRail: {
    width: 14,
    alignItems: 'center',
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    marginTop: 3,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginVertical: 4,
  },
  timelineBody: {
    flex: 1,
    paddingBottom: SPACING.md,
  },
  timelineLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  timelineLabelReached: {
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  timelineHint: {
    fontSize: 11.5,
    lineHeight: 16,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  empty: {
    marginHorizontal: SPACING.screenX,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.cardPad,
  },
  emptyTitle: {
    ...TYPOGRAPHY.cardTitle,
    color: COLORS.textPrimary,
  },
  emptyText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
});
