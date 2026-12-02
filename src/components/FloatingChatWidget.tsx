import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, RADII, SHADOWS, SPACING } from '../theme/tokens';
import { usePrototype } from '../context/PrototypeContext';

export const FloatingChatWidget: React.FC = () => {
  const insets = useSafeAreaInsets();
  const {
    currentAdvice,
    adviceVisible,
    randomizeAdvice,
    setAdviceVisible,
    openChat,
    activeTab,
  } = usePrototype();

  const showAdvice = adviceVisible && !!currentAdvice && activeTab === 'Home';

  return (
    <View
      style={[styles.wrapper, { bottom: SPACING.chatBottom + insets.bottom }]}
      pointerEvents="box-none"
    >
      {showAdvice ? (
        <View style={styles.bubbleRow}>
          <View style={styles.bubble}>
            <View style={styles.bubbleHeader}>
              <View style={styles.tipTag}>
                <Ionicons name="sparkles" size={11} color={COLORS.goldDark} />
                <Text style={styles.tipTagText}>AI TIP</Text>
              </View>
              <TouchableOpacity
                onPress={() => setAdviceVisible(false)}
                hitSlop={10}
                style={styles.dismiss}
                accessibilityLabel="Dismiss AI tip"
              >
                <Ionicons name="close" size={14} color={COLORS.textMuted} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => openChat()}
              accessibilityLabel="Open the AI program guide"
            >
              <Text style={styles.bubbleText}>{currentAdvice.text}</Text>
            </TouchableOpacity>

            <View style={styles.bubbleFooter}>
              <TouchableOpacity
                onPress={randomizeAdvice}
                hitSlop={8}
                accessibilityLabel="Show another AI tip"
              >
                <Text style={styles.nextTip}>Next tip</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => openChat()} hitSlop={8}>
                <Text style={styles.askGuide}>Ask guide →</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.launcher}
            activeOpacity={0.85}
            onPress={() => openChat()}
            accessibilityLabel="Open AI program guide"
          >
            <Ionicons name="chatbubbles" size={25} color={COLORS.white} />
            <View style={styles.statusDot} />
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          style={styles.launcher}
          activeOpacity={0.85}
          onPress={() => openChat()}
          accessibilityLabel="Open AI program guide"
        >
          <Ionicons name="chatbubbles" size={25} color={COLORS.white} />
          <View style={styles.statusDot} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    right: 20,
    zIndex: 20,
    alignItems: 'flex-end',
  },
  bubbleRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
  },
  bubble: {
    maxWidth: 235,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.base,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    padding: SPACING.md,
    ...SHADOWS.card,
  },
  bubbleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  tipTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.goldLight,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  tipTagText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
    color: COLORS.goldDark,
  },
  dismiss: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubbleText: {
    fontSize: 12.5,
    lineHeight: 18,
    color: COLORS.textPrimary,
  },
  bubbleFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  nextTip: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.goldDark,
  },
  askGuide: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.primary,
  },
  launcher: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.widget,
  },
  statusDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.gold,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
});
