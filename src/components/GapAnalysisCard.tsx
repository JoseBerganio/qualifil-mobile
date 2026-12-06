import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { ELIGIBILITY_META } from '../theme/status';
import { ProgramItem, ProfileFieldKey } from '../types/prototype';

interface Props {
  program: ProgramItem;
  onFixProfile: (field?: ProfileFieldKey) => void;
  onFixDocument: (docType: string) => void;
}

export const GapAnalysisCard: React.FC<Props> = ({
  program,
  onFixProfile,
  onFixDocument,
}) => {
  const [showHowItWorks, setShowHowItWorks] = useState(true);

  const gaps = program.rules.filter(
    (rule) => rule.status !== 'MET' && rule.fixAction !== 'none',
  );
  const fixedBlocks = program.rules.filter(
    (rule) => rule.status === 'UNMET' && rule.fixAction === 'none',
  );

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.eyebrow}>GAP ANALYSIS</Text>
          <Text style={styles.title}>
            {program.metCount} of {program.totalRules} criteria met
          </Text>
        </View>
        <View style={styles.percentBadge}>
          <Text style={styles.percentText}>{program.matchPercent}%</Text>
        </View>
      </View>

      <View style={styles.bar}>
        {program.metCount > 0 ? (
          <View
            style={[
              styles.segment,
              { flex: program.metCount, backgroundColor: COLORS.primary },
            ]}
          />
        ) : null}
        {program.unknownCount > 0 ? (
          <View
            style={[
              styles.segment,
              { flex: program.unknownCount, backgroundColor: COLORS.gold },
            ]}
          />
        ) : null}
        {program.unmetCount > 0 ? (
          <View
            style={[
              styles.segment,
              { flex: program.unmetCount, backgroundColor: COLORS.crimson },
            ]}
          />
        ) : null}
      </View>

      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.primary }]} />
          <Text style={styles.legendText}>{program.metCount} met</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.gold }]} />
          <Text style={styles.legendText}>
            {program.unknownCount} to confirm
          </Text>
        </View>
        <View style={styles.legendItem}>
          <View
            style={[styles.legendDot, { backgroundColor: COLORS.crimson }]}
          />
          <Text style={styles.legendText}>{program.unmetCount} unmet</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.howToggle}
        onPress={() => setShowHowItWorks((current) => !current)}
        activeOpacity={0.8}
        accessibilityLabel="Toggle gap analysis explanation"
      >
        <View style={styles.howToggleLeft}>
          <Ionicons
            name="analytics-outline"
            size={16}
            color={COLORS.primary}
          />
          <Text style={styles.howToggleText}>How gap analysis works</Text>
        </View>
        <Ionicons
          name={showHowItWorks ? 'chevron-up' : 'chevron-down'}
          size={16}
          color={COLORS.primary}
        />
      </TouchableOpacity>

      {showHowItWorks ? (
        <View style={styles.howBox}>
          <View style={styles.stepRow}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <Text style={styles.stepText}>
              We compare your verified profile and attached documents with
              every published CSWDO Silay rule.
            </Text>
          </View>
          <View style={styles.stepRow}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <Text style={styles.stepText}>
              Each rule becomes MET, UNKNOWN, or UNMET. UNKNOWN means one detail
              is still missing.
            </Text>
          </View>
          <View style={styles.stepRow}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <Text style={styles.stepText}>
              Tap a gap below to update your profile or upload the missing
              document. Results recalculate instantly.
            </Text>
          </View>
        </View>
      ) : null}

      {gaps.length > 0 ? (
        <View style={styles.fixBox}>
          <Text style={styles.fixTitle}>Fix your gaps</Text>
          <Text style={styles.fixSubtitle}>
            {gaps.length} action{gaps.length === 1 ? '' : 's'} can improve this
            application.
          </Text>

          {gaps.map((gap) => {
            const meta = ELIGIBILITY_META[gap.status];
            const isDocument = gap.fixAction === 'document';
            return (
              <View key={gap.id} style={styles.gapRow}>
                <View
                  style={[
                    styles.gapIcon,
                    { backgroundColor: meta.backgroundColor },
                  ]}
                >
                  <Ionicons
                    name={isDocument ? 'document-attach-outline' : 'person-outline'}
                    size={17}
                    color={meta.color}
                  />
                </View>

                <View style={styles.gapBody}>
                  <View style={styles.gapTitleRow}>
                    <Text style={styles.gapLabel}>{gap.label}</Text>
                    <View
                      style={[
                        styles.gapPill,
                        { backgroundColor: meta.backgroundColor },
                      ]}
                    >
                      <Text style={[styles.gapPillText, { color: meta.color }]}>
                        {meta.label}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.gapRequirement}>{gap.requirement}</Text>
                  <Text style={styles.gapHint}>{gap.fixHint}</Text>
                </View>

                <TouchableOpacity
                  style={styles.fixButton}
                  onPress={() =>
                    isDocument
                      ? onFixDocument(gap.value)
                      : onFixProfile(gap.fixField)
                  }
                  activeOpacity={0.85}
                  accessibilityLabel={
                    isDocument
                      ? `Upload ${gap.value}`
                      : `Update ${gap.label}`
                  }
                >
                  <Text style={styles.fixButtonText}>
                    {isDocument ? 'Upload' : 'Update'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      ) : (
        <View style={styles.readyBox}>
          <Ionicons
            name="checkmark-circle"
            size={20}
            color={COLORS.success}
          />
          <Text style={styles.readyText}>
            No gaps found. You meet every listed criterion for this program.
          </Text>
        </View>
      )}

      {fixedBlocks.length > 0 ? (
        <View style={styles.fixedBox}>
          <Ionicons
            name="lock-closed-outline"
            size={15}
            color={COLORS.crimson}
          />
          <Text style={styles.fixedText}>
            {fixedBlocks.length} rule
            {fixedBlocks.length === 1 ? '' : 's'} cannot be changed from the app:{' '}
            {fixedBlocks.map((rule) => rule.label).join(', ')}. Consider another
            program that matches your profile.
          </Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginTop: SPACING.sectionGap,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.cardPad,
    ...SHADOWS.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  headerText: {
    flex: 1,
  },
  eyebrow: {
    ...TYPOGRAPHY.eyebrow,
    color: COLORS.primary,
    marginBottom: 2,
  },
  title: {
    ...TYPOGRAPHY.cardTitle,
    color: COLORS.textPrimary,
  },
  percentBadge: {
    minWidth: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
  },
  percentText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primary,
  },
  bar: {
    flexDirection: 'row',
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.background,
    overflow: 'hidden',
    marginTop: SPACING.base,
  },
  segment: {
    height: '100%',
  },
  legendRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginTop: SPACING.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  legendDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  legendText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  howToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
    marginTop: SPACING.base,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  howToggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  howToggleText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  howBox: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADII.md,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
  },
  stepNumber: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepNumberText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.white,
  },
  stepText: {
    flex: 1,
    fontSize: 12.5,
    lineHeight: 18,
    color: COLORS.textPrimary,
  },
  fixBox: {
    marginTop: SPACING.base,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.base,
  },
  fixTitle: {
    ...TYPOGRAPHY.cardTitle,
    color: COLORS.textPrimary,
  },
  fixSubtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: SPACING.sm,
  },
  gapRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  gapIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gapBody: {
    flex: 1,
  },
  gapTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  gapLabel: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  gapPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADII.pill,
  },
  gapPillText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  gapRequirement: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
  gapHint: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  fixButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.primary,
  },
  fixButtonText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  readyBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    backgroundColor: COLORS.successLight,
    borderRadius: RADII.md,
    padding: SPACING.md,
    marginTop: SPACING.base,
  },
  readyText: {
    flex: 1,
    fontSize: 12.5,
    lineHeight: 18,
    color: COLORS.success,
    fontWeight: '600',
  },
  fixedBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    backgroundColor: COLORS.crimsonLight,
    borderRadius: RADII.md,
    padding: SPACING.md,
    marginTop: SPACING.md,
  },
  fixedText: {
    flex: 1,
    fontSize: 11.5,
    lineHeight: 17,
    color: COLORS.crimson,
  },
});
