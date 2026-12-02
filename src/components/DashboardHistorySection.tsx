import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { STAGE_META } from '../theme/status';
import { ApplicationHistoryItem } from '../types/prototype';

interface Props {
  items: ApplicationHistoryItem[];
  onViewAll: () => void;
  onSelectItem: (item: ApplicationHistoryItem) => void;
}

export const DashboardHistorySection: React.FC<Props> = ({
  items,
  onViewAll,
  onSelectItem,
}) => {
  const visibleItems = items.slice(0, 2);

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>RECENT HISTORY</Text>
          <Text style={styles.title}>Application History</Text>
        </View>
        <TouchableOpacity
          onPress={onViewAll}
          hitSlop={8}
          accessibilityLabel="View all applications"
        >
          <Text style={styles.link}>View All</Text>
        </TouchableOpacity>
      </View>

      {visibleItems.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="folder-open-outline" size={24} color={COLORS.primary} />
          <Text style={styles.emptyTitle}>No applications yet</Text>
          <Text style={styles.emptyText}>
            Pick a program above to start your first application.
          </Text>
        </View>
      ) : (
        visibleItems.map((item) => {
          const stage = STAGE_META[item.stage];
          return (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => onSelectItem(item)}
              accessibilityLabel={`Open ${item.programTitle} history`}
            >
              <View style={styles.cardTop}>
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
                    style={[styles.stageDot, { backgroundColor: stage.dotColor }]}
                  />
                  <Text style={[styles.stageText, { color: stage.color }]}>
                    {stage.label}
                  </Text>
                </View>
              </View>

              <Text style={styles.cardTitle} numberOfLines={2}>
                {item.programTitle}
              </Text>

              <View style={styles.cardMetaRow}>
                <Text style={styles.cardMeta}>{item.submittedDate}</Text>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color={COLORS.textMuted}
                />
              </View>
            </TouchableOpacity>
          );
        })
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginHorizontal: SPACING.screenX,
    marginTop: SPACING.sectionGap,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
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
  link: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    paddingVertical: 6,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 18,
    marginBottom: SPACING.md,
    ...SHADOWS.card,
  },
  cardTop: {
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
    marginBottom: SPACING.sm,
  },
  cardMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  cardMeta: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    flex: 1,
  },
  empty: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.cardPad,
    alignItems: 'flex-start',
    gap: SPACING.xs,
  },
  emptyTitle: {
    ...TYPOGRAPHY.cardTitle,
    color: COLORS.textPrimary,
  },
  emptyText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
});
