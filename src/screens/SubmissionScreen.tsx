import React from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { usePrototype } from '../context/PrototypeContext';

export const SubmissionScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const {
    profile,
    selectedProgram,
    stagedDocuments,
    goBackInFlow,
    openPreview,
    deleteDocument,
    openAddDocument,
    closeAddDocument,
    addDocument,
    addDocumentVisible,
    extraDocumentOptions,
    submitCurrentApplication,
  } = usePrototype();

  if (!selectedProgram) return null;

  const canSubmit = stagedDocuments.length > 0;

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
              accessibilityLabel="Back to action plan"
            >
              <Ionicons
                name="arrow-back"
                size={20}
                color={COLORS.textPrimary}
              />
            </TouchableOpacity>
            <Text style={styles.topBarTitle}>Review Submission</Text>
            <View style={styles.backButtonPlaceholder} />
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryEyebrow}>APPLICANT SUMMARY</Text>
            <Text style={styles.applicantName}>{profile.fullName}</Text>
            <Text style={styles.applicantMeta}>
              {profile.barangay} • {profile.mobile}
            </Text>

            <View style={styles.divider} />

            <Text style={styles.programTitle}>{selectedProgram.title}</Text>
            <Text style={styles.programMeta}>
              {selectedProgram.agency} • {selectedProgram.benefit}
            </Text>

            <View style={styles.summaryStatus}>
              <Ionicons name="time-outline" size={14} color={COLORS.goldDark} />
              <Text style={styles.summaryStatusText}>
                Reference number is generated after submission.
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Attached Documents</Text>
              <Text style={styles.sectionCount}>
                {stagedDocuments.length} file
                {stagedDocuments.length === 1 ? '' : 's'}
              </Text>
            </View>

            {stagedDocuments.length === 0 ? (
              <View style={styles.emptyDocs}>
                <Ionicons
                  name="document-outline"
                  size={26}
                  color={COLORS.crimson}
                />
                <Text style={styles.emptyTitle}>No documents attached</Text>
                <Text style={styles.emptyText}>
                  Add at least one supporting document before submitting.
                </Text>
              </View>
            ) : (
              stagedDocuments.map((document) => (
                <View key={document.id} style={styles.docRow}>
                  <TouchableOpacity
                    style={styles.docBody}
                    activeOpacity={0.85}
                    onPress={() => openPreview(document)}
                    accessibilityLabel={`Preview ${document.docType}`}
                  >
                    <View style={styles.docIcon}>
                      <Ionicons
                        name="document-text"
                        size={22}
                        color={COLORS.primary}
                      />
                    </View>
                    <View style={styles.docText}>
                      <Text style={styles.docType} numberOfLines={1}>
                        {document.docType}
                      </Text>
                      <Text style={styles.docMeta} numberOfLines={1}>
                        {document.name} • {document.fileSize}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  <View style={styles.docActions}>
                    <TouchableOpacity
                      style={styles.viewButton}
                      onPress={() => openPreview(document)}
                      accessibilityLabel={`View ${document.docType}`}
                    >
                      <Ionicons
                        name="eye-outline"
                        size={18}
                        color={COLORS.primary}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => deleteDocument(document.id)}
                      accessibilityLabel={`Delete ${document.docType}`}
                    >
                      <Ionicons
                        name="trash-outline"
                        size={17}
                        color={COLORS.crimson}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}

            <TouchableOpacity
              style={styles.addButton}
              onPress={openAddDocument}
              activeOpacity={0.85}
              accessibilityLabel="Add another document"
            >
              <Ionicons name="add" size={18} color={COLORS.primary} />
              <Text style={styles.addButtonText}>Add Another Document</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.notice}>
            <Ionicons
              name="shield-checkmark-outline"
              size={16}
              color={COLORS.primary}
            />
            <Text style={styles.noticeText}>
              By submitting, you confirm the information is accurate. Your
              application will be visible to your barangay and the LGU.
            </Text>
          </View>
        </ScrollView>

        <View
          style={[
            styles.footer,
            { paddingBottom: Math.max(insets.bottom, SPACING.md) },
          ]}
        >
          <Text style={styles.footerHint}>
            {canSubmit
              ? 'You can still go back to add or remove documents.'
              : 'Add at least one document to enable submission.'}
          </Text>
          <TouchableOpacity
            style={[
              styles.primaryButton,
              !canSubmit && styles.primaryButtonDisabled,
            ]}
            onPress={submitCurrentApplication}
            disabled={!canSubmit}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Submit Application</Text>
            <Ionicons name="send" size={17} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>

      <Modal
        visible={addDocumentVisible}
        transparent
        animationType="slide"
        onRequestClose={closeAddDocument}
      >
        <View style={styles.sheetBackdrop}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={closeAddDocument}
            activeOpacity={1}
            accessibilityLabel="Close document picker"
          />
          <View
            style={[
              styles.sheet,
              { paddingBottom: Math.max(insets.bottom, SPACING.base) },
            ]}
          >
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <View style={styles.sheetHeaderText}>
                <Text style={styles.sheetEyebrow}>DOCUMENT UPLOAD</Text>
                <Text style={styles.sheetTitle}>Add a document</Text>
              </View>
              <TouchableOpacity
                style={styles.sheetClose}
                onPress={closeAddDocument}
                accessibilityLabel="Close document picker"
              >
                <Ionicons name="close" size={20} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.sheetList}
              showsVerticalScrollIndicator={false}
            >
              {extraDocumentOptions.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={styles.sheetOption}
                  activeOpacity={0.85}
                  onPress={() => addDocument(option)}
                >
                  <View style={styles.sheetOptionIcon}>
                    <Ionicons
                      name="document-attach-outline"
                      size={20}
                      color={COLORS.primary}
                    />
                  </View>
                  <View style={styles.sheetOptionText}>
                    <Text style={styles.sheetOptionName}>{option.name}</Text>
                    <Text style={styles.sheetOptionMeta}>
                      {option.docType} • {option.fileSize}
                    </Text>
                  </View>
                  <Ionicons name="add-circle" size={22} color={COLORS.primary} />
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity
              style={styles.sheetCancel}
              onPress={closeAddDocument}
              activeOpacity={0.8}
            >
              <Text style={styles.sheetCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.hero,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.cardPad,
    ...SHADOWS.card,
  },
  summaryEyebrow: {
    ...TYPOGRAPHY.eyebrow,
    color: COLORS.primary,
    marginBottom: 4,
  },
  applicantName: {
    ...TYPOGRAPHY.screenTitle,
    color: COLORS.textPrimary,
  },
  applicantMeta: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.base,
  },
  programTitle: {
    ...TYPOGRAPHY.cardTitle,
    color: COLORS.textPrimary,
  },
  programMeta: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  summaryStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.goldLight,
    borderRadius: RADII.md,
    padding: SPACING.md,
    marginTop: SPACING.md,
  },
  summaryStatusText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.goldDark,
    flex: 1,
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
  },
  sectionCount: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.base,
    marginBottom: SPACING.md,
  },
  docBody: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  docIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docText: {
    flex: 1,
  },
  docType: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  docMeta: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  docActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginLeft: SPACING.sm,
  },
  viewButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.crimsonLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyDocs: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.cardPad,
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    ...TYPOGRAPHY.cardTitle,
    color: COLORS.textPrimary,
    marginTop: SPACING.sm,
  },
  emptyText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    minHeight: 52,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surface,
  },
  addButtonText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.primary,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADII.md,
    padding: SPACING.md,
    marginTop: SPACING.sectionGap,
  },
  noticeText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textPrimary,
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
  sheetBackdrop: {
    flex: 1,
    backgroundColor: COLORS.backdrop,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADII.hero,
    borderTopRightRadius: RADII.hero,
    paddingHorizontal: SPACING.screenX,
    paddingTop: SPACING.md,
    ...SHADOWS.modal,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.border,
    marginBottom: SPACING.md,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: SPACING.base,
  },
  sheetHeaderText: {
    flex: 1,
  },
  sheetEyebrow: {
    ...TYPOGRAPHY.eyebrow,
    color: COLORS.primary,
    marginBottom: 2,
  },
  sheetTitle: {
    ...TYPOGRAPHY.sectionTitle,
    color: COLORS.textPrimary,
  },
  sheetClose: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetList: {
    maxHeight: 380,
  },
  sheetOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    minHeight: 60,
  },
  sheetOptionIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetOptionText: {
    flex: 1,
  },
  sheetOptionName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  sheetOptionMeta: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  sheetCancel: {
    minHeight: 52,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.base,
  },
  sheetCancelText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
});
