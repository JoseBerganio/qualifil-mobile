import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { getGapSummary, getMatchMeta } from '../lib/eligibility';
import { usePrototype } from '../context/PrototypeContext';

type FilterKey = 'All' | 'Medical' | 'Education' | 'Senior' | 'PWD' | 'Family';

const FILTERS: FilterKey[] = [
  'All',
  'Medical',
  'Education',
  'Senior',
  'PWD',
  'Family',
];

const matchesFilter = (
  category: string,
  title: string,
  agency: string,
  filter: FilterKey,
) => {
  if (filter === 'All') return true;
  const haystack = `${category} ${title} ${agency}`.toLowerCase();
  if (filter === 'Medical') return /medical|hospital|health|aics/.test(haystack);
  if (filter === 'Education') return /education|school|scholar|student/.test(haystack);
  if (filter === 'Senior') return /senior|pension|osca/.test(haystack);
  if (filter === 'PWD') return /pwd|disability/.test(haystack);
  if (filter === 'Family') return /family|solo parent|welfare/.test(haystack);
  return true;
};

export const ProgramsCatalogScreen: React.FC = () => {
  const { programs, openProgram } = usePrototype();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterKey>('All');

  const filteredPrograms = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return programs.filter((program) => {
      const text = `${program.title} ${program.agency} ${program.description}`.toLowerCase();
      const matchesQuery = !normalized || text.includes(normalized);
      return (
        matchesQuery &&
        matchesFilter(program.category, program.title, program.agency, filter)
      );
    });
  }, [filter, programs, query]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>BROWSE ASSISTANCE</Text>
          <Text style={styles.title}>All Programs</Text>
          <Text style={styles.subtitle}>
            Compare CSWDO Silay programs and open one to see your rule-by-rule
            gap analysis.
          </Text>
        </View>

        <View style={styles.searchRow}>
          <Ionicons name="search" size={18} color={COLORS.textMuted} />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search programs or agencies"
            placeholderTextColor={COLORS.textMuted}
            returnKeyType="search"
          />
          {query.length > 0 ? (
            <TouchableOpacity
              onPress={() => setQuery('')}
              hitSlop={8}
              accessibilityLabel="Clear search"
            >
              <Ionicons
                name="close-circle"
                size={18}
                color={COLORS.textMuted}
              />
            </TouchableOpacity>
          ) : null}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <TouchableOpacity
                key={item}
                style={[styles.filterChip, active && styles.filterChipActive]}
                onPress={() => setFilter(item)}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
              >
                <Text
                  style={[
                    styles.filterText,
                    active && styles.filterTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <Text style={styles.resultCount}>
          {filteredPrograms.length} program
          {filteredPrograms.length === 1 ? '' : 's'} available
        </Text>

        {filteredPrograms.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="search-outline" size={26} color={COLORS.primary} />
            </View>
            <Text style={styles.emptyTitle}>No matching programs</Text>
            <Text style={styles.emptyText}>
              Try another keyword or choose the All filter.
            </Text>
          </View>
        ) : (
          filteredPrograms.map((program) => {
            const urgent = program.tag === 'Closing Soon';
            const match = getMatchMeta(program);
            return (
              <TouchableOpacity
                key={program.id}
                style={styles.card}
                activeOpacity={0.85}
                onPress={() => openProgram(program.id)}
                accessibilityLabel={`Open ${program.title}`}
              >
                <View style={styles.cardTop}>
                  <View
                    style={[
                      styles.tag,
                      urgent ? styles.tagCrimson : styles.tagGold,
                    ]}
                  >
                    <Text
                      style={[
                        styles.tagText,
                        urgent ? styles.tagTextCrimson : styles.tagTextGold,
                      ]}
                    >
                      {program.tag}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.matchChip,
                      { backgroundColor: match.backgroundColor },
                    ]}
                  >
                    <Text style={[styles.matchText, { color: match.color }]}>
                      {program.metCount}/{program.totalRules} met
                    </Text>
                  </View>
                </View>

                <Text style={styles.cardTitle}>{program.title}</Text>
                <Text style={styles.cardAgency}>{program.agency}</Text>
                <Text style={[styles.cardGap, { color: match.color }]}>
                  {match.label} • {getGapSummary(program)}
                </Text>
                <Text style={styles.cardDescription} numberOfLines={2}>
                  {program.description}
                </Text>

                <View style={styles.cardFooter}>
                  <View style={styles.footerText}>
                    <Text style={styles.footerLabel}>BENEFIT</Text>
                    <Text style={styles.footerValue}>{program.benefit}</Text>
                  </View>
                  <View style={styles.footerText}>
                    <Text style={styles.footerLabel}>DEADLINE</Text>
                    <Text style={styles.footerValue}>{program.deadline}</Text>
                  </View>
                  <View style={styles.arrowCircle}>
                    <Ionicons
                      name="arrow-forward"
                      size={16}
                      color={COLORS.white}
                    />
                  </View>
                </View>
              </TouchableOpacity>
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
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginHorizontal: SPACING.screenX,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    minHeight: 52,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textPrimary,
    paddingVertical: SPACING.md,
  },
  filterRow: {
    gap: SPACING.sm,
    paddingHorizontal: SPACING.screenX,
    paddingVertical: SPACING.base,
  },
  filterChip: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: SPACING.base,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  filterTextActive: {
    color: COLORS.white,
    fontWeight: '700',
  },
  resultCount: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginHorizontal: SPACING.screenX,
    marginBottom: SPACING.md,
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
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  tag: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagGold: {
    backgroundColor: COLORS.goldLight,
  },
  tagCrimson: {
    backgroundColor: COLORS.crimsonLight,
  },
  tagText: {
    fontSize: 10.5,
    fontWeight: '700',
  },
  tagTextGold: {
    color: COLORS.goldDark,
  },
  tagTextCrimson: {
    color: COLORS.crimson,
  },
  matchChip: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  matchText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.primary,
  },
  cardTitle: {
    ...TYPOGRAPHY.cardTitle,
    color: COLORS.textPrimary,
  },
  cardAgency: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  cardGap: {
    fontSize: 11.5,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
  cardDescription: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginTop: SPACING.base,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  footerText: {
    flex: 1,
  },
  footerLabel: {
    ...TYPOGRAPHY.eyebrow,
    color: COLORS.textMuted,
  },
  footerValue: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  arrowCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    marginHorizontal: SPACING.screenX,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.cardPad,
    alignItems: 'flex-start',
  },
  emptyIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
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
