import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { getGapSummary, getMatchMeta } from '../lib/eligibility';
import { ProgramItem } from '../types/prototype';

interface Props {
  programs: ProgramItem[];
  onSelectProgram: (program: ProgramItem) => void;
  onSeeAll: () => void;
}

export const ProgramHeroContainer: React.FC<Props> = ({
  programs,
  onSelectProgram,
  onSeeAll,
}) => {
  return (
    <View style={styles.hero}>
      <View style={styles.headerRow}>
        <View style={styles.headerText}>
          <View style={styles.eyebrowRow}>
            <View style={styles.goldDot} />
            <Text style={styles.eyebrow}>AVAILABLE ASSISTANCE</Text>
          </View>
          <Text style={styles.heroTitle}>Programs for You</Text>
        </View>

        <TouchableOpacity
          style={styles.seeAllButton}
          onPress={onSeeAll}
          activeOpacity={0.8}
          accessibilityLabel="See all assistance programs"
        >
          <Text style={styles.seeAllText}>All ({programs.length})</Text>
          <Ionicons name="chevron-forward" size={14} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitle}>
        Tap a program to see its rule-by-rule gap analysis and requirements
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={264 + 14}
        contentContainerStyle={styles.carousel}
      >
        {programs.map((program) => {
          const urgent = program.tag === 'Closing Soon';
          const match = getMatchMeta(program);
          return (
            <TouchableOpacity
              key={program.id}
              style={styles.card}
              activeOpacity={0.9}
              onPress={() => onSelectProgram(program)}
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

              <Text style={styles.cardTitle} numberOfLines={2}>
                {program.title}
              </Text>
              <Text style={styles.cardAgency}>{program.agency}</Text>
              <Text style={[styles.cardGap, { color: match.color }]}>
                {getGapSummary(program)}
              </Text>

              <View style={styles.divider} />

              <View style={styles.cardFooter}>
                <View style={styles.benefitBlock}>
                  <Text style={styles.benefitLabel}>BENEFIT</Text>
                  <Text style={styles.benefitValue}>{program.benefit}</Text>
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
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  hero: {
    backgroundColor: COLORS.primary,
    borderRadius: RADII.hero,
    marginHorizontal: SPACING.screenX,
    padding: SPACING.cardPad,
    ...SHADOWS.hero,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  headerText: {
    flex: 1,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  goldDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.gold,
    marginRight: 6,
  },
  eyebrow: {
    ...TYPOGRAPHY.eyebrow,
    color: COLORS.primarySoft,
  },
  heroTitle: {
    ...TYPOGRAPHY.heroTitle,
    color: COLORS.white,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: RADII.pill,
    minHeight: 44,
  },
  seeAllText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.white,
  },
  subtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primarySoft,
    marginTop: SPACING.sm,
    marginBottom: SPACING.base,
  },
  carousel: {
    gap: 14,
    paddingRight: 2,
  },
  card: {
    width: 264,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    padding: 18,
    justifyContent: 'space-between',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
    gap: SPACING.sm,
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
    minHeight: 42,
  },
  cardAgency: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  cardGap: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  benefitBlock: {
    flex: 1,
  },
  benefitLabel: {
    ...TYPOGRAPHY.eyebrow,
    color: COLORS.textMuted,
  },
  benefitValue: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.primary,
    marginTop: 1,
  },
  arrowCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
