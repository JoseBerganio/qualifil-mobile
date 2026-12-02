import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../theme/tokens';

interface PrototypeDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  cancelLabel?: string;
  onCancel?: () => void;
  destructive?: boolean;
}

/**
 * Lightweight in-app dialog. `Alert.alert` is a no-op on React Native Web,
 * so confirmations and notices use this modal instead.
 */
export const PrototypeDialog: React.FC<PrototypeDialogProps> = ({
  visible,
  title,
  message,
  confirmLabel,
  onConfirm,
  cancelLabel = 'Cancel',
  onCancel,
  destructive = false,
}) => {
  if (!visible) return null;

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={onCancel ?? onConfirm}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <TouchableOpacity
            style={[styles.confirm, destructive && styles.confirmDestructive]}
            activeOpacity={0.85}
            onPress={onConfirm}
            accessibilityRole="button"
          >
            <Text style={styles.confirmText}>{confirmLabel}</Text>
          </TouchableOpacity>

          {onCancel ? (
            <TouchableOpacity
              style={styles.cancel}
              activeOpacity={0.7}
              onPress={onCancel}
              accessibilityRole="button"
            >
              <Text style={styles.cancelText}>{cancelLabel}</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.screenX,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.hero,
    padding: 24,
    ...SHADOWS.modal,
  },
  title: {
    ...TYPOGRAPHY.sectionTitle,
    color: COLORS.textPrimary,
  },
  message: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
    marginBottom: SPACING.base,
  },
  confirm: {
    minHeight: 48,
    borderRadius: RADII.base,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
  },
  confirmDestructive: {
    backgroundColor: COLORS.crimson,
  },
  confirmText: {
    ...TYPOGRAPHY.cardTitle,
    color: COLORS.white,
  },
  cancel: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.sm,
  },
  cancelText: {
    ...TYPOGRAPHY.cardTitle,
    color: COLORS.textSecondary,
  },
});
