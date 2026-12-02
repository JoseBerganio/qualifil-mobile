import React from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { usePrototype } from '../context/PrototypeContext';

export const DocumentPreviewModal: React.FC = () => {
  const { previewDocument, closePreview } = usePrototype();

  if (!previewDocument) return null;

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={closePreview}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.eyebrow}>DOCUMENT PREVIEW</Text>
              <Text style={styles.title}>Attached file</Text>
            </View>
            <TouchableOpacity
              onPress={closePreview}
              style={styles.closeButton}
              hitSlop={8}
              accessibilityLabel="Close document preview"
            >
              <Ionicons name="close" size={20} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>

          <View style={styles.preview}>
            <View style={styles.previewIcon}>
              <Ionicons
                name="document-text"
                size={44}
                color={COLORS.primary}
              />
            </View>
            <Text style={styles.previewName} numberOfLines={2}>
              {previewDocument.name}
            </Text>
            <View style={styles.previewLineWide} />
            <View style={styles.previewLine} />
            <View style={styles.previewLineShort} />
            <View style={styles.scanTag}>
              <Ionicons name="scan-outline" size={12} color={COLORS.goldDark} />
              <Text style={styles.scanTagText}>Simulated scan preview</Text>
            </View>
          </View>

          <Text style={styles.docType}>{previewDocument.docType}</Text>
          <Text style={styles.summary}>{previewDocument.previewSummary}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>FILE SIZE</Text>
              <Text style={styles.metaValue}>{previewDocument.fileSize}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>STATUS</Text>
              <Text style={[styles.metaValue, styles.metaValueGold]}>
                Attached
              </Text>
            </View>
          </View>

          <Text style={styles.uploadedAt}>{previewDocument.uploadedAt}</Text>

          <TouchableOpacity
            style={styles.doneButton}
            onPress={closePreview}
            activeOpacity={0.85}
          >
            <Text style={styles.doneText}>Close Preview</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.backdrop,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.screenX,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.hero,
    padding: SPACING.sectionGap,
    ...SHADOWS.modal,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: SPACING.base,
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
    ...TYPOGRAPHY.screenTitle,
    color: COLORS.textPrimary,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  preview: {
    backgroundColor: COLORS.background,
    borderRadius: RADII.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.cardPad,
    alignItems: 'center',
  },
  previewIcon: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  previewName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  previewLineWide: {
    width: '82%',
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.border,
    marginBottom: 6,
  },
  previewLine: {
    width: '66%',
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.border,
    marginBottom: 6,
  },
  previewLineShort: {
    width: '48%',
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.border,
    marginBottom: SPACING.md,
  },
  scanTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.goldLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  scanTagText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.goldDark,
  },
  docType: {
    ...TYPOGRAPHY.cardTitle,
    color: COLORS.textPrimary,
    marginTop: SPACING.base,
  },
  summary: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  metaRow: {
    flexDirection: 'row',
    gap: SPACING.sectionGap,
    marginTop: SPACING.base,
  },
  metaItem: {
    flex: 1,
  },
  metaLabel: {
    ...TYPOGRAPHY.eyebrow,
    color: COLORS.textMuted,
    marginBottom: 2,
  },
  metaValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  metaValueGold: {
    color: COLORS.goldDark,
  },
  uploadedAt: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginTop: SPACING.sm,
  },
  doneButton: {
    height: 52,
    borderRadius: RADII.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.sectionGap,
  },
  doneText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.white,
  },
});
