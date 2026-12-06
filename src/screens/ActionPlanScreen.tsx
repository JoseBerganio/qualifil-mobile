import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { ELIGIBILITY_META } from '../theme/status';
import { GapAnalysisCard } from '../components/GapAnalysisCard';
import { usePrototype } from '../context/PrototypeContext';

export const ActionPlanScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const {
    selectedProgram,
    stagedDocuments,
    profile,
    goBackInFlow,
    uploadDocument,
    addDocument,
    openPreview,
    proceedToSubmission,
    openProfileEditor,
    extraDocumentOptions,
  } = usePrototype();

  if (!selectedProgram) return null;

  const attachedTypes = new Set(
    stagedDocuments.map((document) => document.docType),
  );
  const attachedRequired = selectedProgram.requiredDocuments.filter((doc) =>
    attachedTypes.has(doc.name),
  ).length;
  const canProceed = stagedDocuments.length > 0;

  const handleFixDocument = (docType: string) => {
    const required = selectedProgram.requiredDocuments.find(
      (document) => document.name === docType,
    );
    if (required) {
      uploadDocument(required);
      return;
    }
    const option = extraDocumentOptions.find(
      (candidate) => candidate.docType === docType || candidate.name === docType,
    );
    if (option) {
      addDocument(option);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.shell}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.topBar}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={goBackInFlow}
              activeOpacity={0.8}
              accessibilityLabel="Go back"
            >
              <Ionicons
                name="arrow-back"
                size={20}
                color={COLORS.textPrimary}
              />
            </TouchableOpacity>
            <Text style={styles.topBarTitle}>Action Plan</Text>
            <View style={styles.backButtonPlaceholder} />
          </View>

          <View style={styles.programCard}>
            <View style={styles.tagRow}>
              <View style={styles.tag}>
                <Text style={styles.tagText}>{selectedProgram.tag}</Text>
              </View>
              <Text style={styles.deadline}>{selectedProgram.deadline}</Text>
            </View>
            <Text style={styles.programTitle}>{selectedProgram.title}</Text>
            <Text style={styles.programAgency}>{selectedProgram.agency}</Text>
            <Text style={styles.programDescription}>
              {selectedProgram.description}
            </Text>

            <View style={styles.benefitRow}>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitLabel}>BENEFIT</Text>
                <Text style={styles.benefitValue}>
                  {selectedProgram.benefit}
                </Text>
              </View>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitLabel}>AGENCY</Text>
                <Text style={styles.benefitValue} numberOfLines={1}>
                  {selectedProgram.agency}
                </Text>
              </View>
            </View>
          </View>

          <GapAnalysisCard
            program={selectedProgram}
            onFixProfile={(field) => openProfileEditor(field)}
            onFixDocument={handleFixDocument}
          />

          {profile.profileCompleteness < 100 ? (
            <TouchableOpacity
              style={styles.profileBanner}
              onPress={() => openProfileEditor()}
              activeOpacity={0.85}
              accessibilityLabel="Open profile management"
            >
              <View style={styles.profileBannerIcon}>
                <Ionicons
                  name="person-circle-outline"
                  size={22}
                  color={COLORS.primary}
                />
              </View>
              <View style={styles.profileBannerText}>
                <Text style={styles.profileBannerTitle}>
                  Profile {profile.profileCompleteness}% complete
                </Text>
                <Text style={styles.profileBannerBody}>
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

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Rule-by-rule breakdown</Text>
            <Text style={styles.sectionSubtitle}>
              Every published CSWDO Silay requirement is checked against your
              verified profile and attached documents.
            </Text>
            {selectedProgram.rules.map((rule) => {
              const meta = ELIGIBILITY_META[rule.status];
              return (
                <View key={rule.id} style={styles.ruleCard}>
                  <View
                    style={[
                      styles.ruleIcon,
                      { backgroundColor: meta.backgroundColor },
                    ]}
                  >
                    <Ionicons
                      name={
                        rule.status === 'MET'
                          ? 'checkmark'
                          : rule.status === 'UNMET'
                            ? 'close'
                            : 'help'
                      }
                      size={16}
                      color={meta.color}
                    />
                  </View>
                  <View style={styles.ruleBody}>
                    <View style={styles.ruleTitleRow}>
                      <Text style={styles.ruleLabel}>{rule.label}</Text>
                      <View
                        style={[
                          styles.rulePill,
                          { backgroundColor: meta.backgroundColor },
                        ]}
                      >
                        <Text style={[styles.rulePillText, { color: meta.color }]}>
                          {meta.label}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.ruleNote}>{rule.note}</Text>
                    <Text style={styles.ruleValue}>
                      Your value: {rule.profileValue}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={[styles.sectionTitle, styles.sectionTitleInline]}>
                Required Documents
              </Text>
              <Text style={styles.sectionCount}>
                {attachedRequired}/{selectedProgram.requiredDocuments.length}{' '}
                attached
              </Text>
            </View>

            {selectedProgram.requiredDocuments.map((required) => {
              const attached = stagedDocuments.find(
                (document) => document.docType === required.name,
              );

              return (
                <TouchableOpacity
                  key={required.id}
                  style={[styles.docSlot, attached && styles.docSlotAttached]}
                  activeOpacity={0.85}
                  onPress={() =>
                    attached ? openPreview(attached) : uploadDocument(required)
                  }
                  accessibilityLabel={
                    attached
                      ? `Preview ${required.name}`
                      : `Upload ${required.name}`
                  }
                >
                  <View
                    style={[
                      styles.docIcon,
                      attached ? styles.docIconAttached : styles.docIconEmpty,
                    ]}
                  >
                    <Ionicons
                      name={attached ? 'checkmark-circle' : 'cloud-upload-outline'}
                      size={22}
                      color={attached ? COLORS.success : COLORS.primary}
                    />
                  </View>

                  <View style={styles.docBody}>
                    <Text style={styles.docName}>{required.name}</Text>
                    {attached ? (
                      <Text style={styles.docAttachedText} numberOfLines={1}>
                        {attached.name} • {attached.fileSize} • Tap to preview
                      </Text>
                    ) : (
                      <Text style={styles.docDescription}>
                        {required.description}
                      </Text>
                    )}
                  </View>

                  <View
                    style={[
                      styles.docAction,
                      attached && styles.docActionAttached,
                    ]}
                  >
                    <Text
                      style={[
                        styles.docActionText,
                        attached && styles.docActionTextAttached,
                      ]}
                    >
                      {attached ? 'View' : 'Upload'}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}

            <View style={styles.uploadHint}>
              <Ionicons
                name="information-circle-outline"
                size={15}
                color={COLORS.goldDark}
              />
              <Text style={styles.uploadHintText}>
                Tap a slot to attach a document. Attached files can be reviewed,
                replaced, or removed before submission.
              </Text>
            </View>
          </View>
        </ScrollView>

        <View
          style={[
            styles.footer,
            { paddingBottom: Math.max(insets.bottom, SPACING.md) },
          ]}
        >
          <Text style={styles.footerHint}>
            {canProceed
              ? `${stagedDocuments.length} document${
                  stagedDocuments.length === 1 ? '' : 's'
                } attached. You can review them on the next screen.`
              : 'Attach at least one required document to continue.'}
          </Text>
          <TouchableOpacity
            style={[
              styles.primaryButton,
              !canProceed && styles.primaryButtonDisabled,
            ]}
            onPress={proceedToSubmission}
            disabled={!canProceed}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Proceed to Submission</Text>
            <Ionicons name="arrow-forward" size={18} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  shell: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: SPACING.screenX,
    paddingBottom: SPACING.bottomSafe,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.base,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonPlaceholder: {
    width: 44,
    height: 44,
  },
  topBarTitle: {
    ...TYPOGRAPHY.sectionTitle,
    color: COLORS.textPrimary,
  },
  programCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.hero,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.cardPad,
    ...SHADOWS.card,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  tag: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.primary,
  },
  deadline: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  programTitle: {
    ...TYPOGRAPHY.screenTitle,
    color: COLORS.textPrimary,
  },
  programAgency: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  programDescription: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: SPACING.md,
  },
  benefitRow: {
    flexDirection: 'row',
    gap: SPACING.base,
    marginTop: SPACING.base,
    paddingTop: SPACING.base,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  benefitItem: {
    flex: 1,
  },
  benefitLabel: {
    ...TYPOGRAPHY.eyebrow,
    color: COLORS.textMuted,
  },
  benefitValue: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 2,
  },
  profileBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginTop: SPACING.base,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.primarySoft,
    padding: SPACING.base,
  },
  profileBannerIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileBannerText: {
    flex: 1,
  },
  profileBannerTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  profileBannerBody: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  section: {
    marginTop: SPACING.sectionGap,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    ...TYPOGRAPHY.sectionTitle,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  sectionTitleInline: {
    marginBottom: 0,
  },
  sectionSubtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: -SPACING.sm,
    marginBottom: SPACING.md,
  },
  sectionCount: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  ruleCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.base,
    marginBottom: SPACING.md,
  },
  ruleIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ruleBody: {
    flex: 1,
  },
  ruleTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  ruleLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
    flex: 1,
  },
  rulePill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  rulePillText: {
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  ruleNote: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  ruleValue: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  docSlot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.primarySoft,
    padding: SPACING.base,
    marginBottom: SPACING.md,
    minHeight: 72,
  },
  docSlotAttached: {
    borderStyle: 'solid',
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  docIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docIconEmpty: {
    backgroundColor: COLORS.primaryLight,
  },
  docIconAttached: {
    backgroundColor: COLORS.successLight,
  },
  docBody: {
    flex: 1,
  },
  docName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  docDescription: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  docAttachedText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    marginTop: 2,
  },
  docAction: {
    minHeight: 36,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.primary,
  },
  docActionAttached: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  docActionText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  docActionTextAttached: {
    color: COLORS.primary,
  },
  uploadHint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    backgroundColor: COLORS.goldLight,
    borderRadius: RADII.md,
    padding: SPACING.md,
  },
  uploadHintText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.goldDark,
    flex: 1,
  },
  footer: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: SPACING.screenX,
    paddingTop: SPACING.md,
  },
  footerHint: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  primaryButton: {
    minHeight: 52,
    borderRadius: RADII.md,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  primaryButtonDisabled: {
    backgroundColor: COLORS.textMuted,
  },
  primaryButtonText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.white,
  },
});
