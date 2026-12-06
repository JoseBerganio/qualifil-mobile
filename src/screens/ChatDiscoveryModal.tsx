import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { usePrototype } from '../context/PrototypeContext';
import { Language } from '../types/prototype';

const LANGUAGE_TABS: { code: Language; label: string }[] = [
  { code: 'eng', label: 'English' },
  { code: 'tag', label: 'Tagalog' },
  { code: 'hil', label: 'Hiligaynon' },
];

const QUICK_PROMPTS: Record<Language, string[]> = {
  eng: [
    'Help with hospital bills',
    'College scholarship',
    'Senior pension',
    'PWD assistance',
    'Solo parent support',
  ],
  tag: [
    'Bulig sa ospital',
    'Tulong sa eskwela',
    'Pension ng senior',
    'Tulong sa PWD',
    'Solo parent support',
  ],
  hil: [
    'Bulig sa ospital',
    'Bulig sa eskwela',
    'Pension sang senior',
    'Bulig sa PWD',
    'Solo parent support',
  ],
};

const PLACEHOLDER: Record<Language, string> = {
  eng: 'Type your message...',
  tag: 'I-type ang mensahe...',
  hil: 'I-type ang mensahe...',
};

export const ChatDiscoveryModal: React.FC = () => {
  const {
    chatVisible,
    closeChat,
    chatMessages,
    sendChatMessage,
    chatLanguage,
    setChatLanguage,
    programs,
    openProgram,
  } = usePrototype();
  const [input, setInput] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  const handleSend = (override?: string) => {
    const text = (override ?? input).trim();
    if (!text) return;
    setInput('');
    sendChatMessage(text);
  };

  const handleSelectProgram = (programId: string) => {
    closeChat();
    openProgram(programId);
  };

  return (
    <Modal
      visible={chatVisible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={closeChat}
    >
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <Ionicons name="sparkles" size={19} color={COLORS.goldDark} />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Qualifil Program Guide</Text>
            <Text style={styles.headerSubtitle}>
              Ask about CSWDO Silay programs
            </Text>
          </View>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={closeChat}
            accessibilityLabel="Close AI guide"
          >
            <Ionicons name="close" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>

        <View style={styles.languageBar}>
          {LANGUAGE_TABS.map((tab) => {
            const active = chatLanguage === tab.code;
            return (
              <TouchableOpacity
                key={tab.code}
                style={[styles.languageTab, active && styles.languageTabActive]}
                onPress={() => setChatLanguage(tab.code)}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
              >
                <Text
                  style={[
                    styles.languageTabText,
                    active && styles.languageTabTextActive,
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.disclaimer}>
          <Ionicons
            name="information-circle-outline"
            size={15}
            color={COLORS.goldDark}
          />
          <Text style={styles.disclaimerText}>
            Guidance only. The rule engine and authorized CSWDO Silay personnel
            make the final decision.
          </Text>
        </View>

        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            ref={scrollRef}
            style={styles.flex}
            contentContainerStyle={styles.chatArea}
            showsVerticalScrollIndicator={false}
            onContentSizeChange={() =>
              scrollRef.current?.scrollToEnd({ animated: true })
            }
            keyboardShouldPersistTaps="handled"
          >
            {chatMessages.map((message) => {
              const isUser = message.sender === 'resident';
              return (
                <View
                  key={message.id}
                  style={[
                    styles.messageWrap,
                    isUser ? styles.alignRight : styles.alignLeft,
                  ]}
                >
                  <View
                    style={[
                      styles.bubble,
                      isUser ? styles.userBubble : styles.botBubble,
                    ]}
                  >
                    <Text
                      style={[
                        styles.bubbleText,
                        isUser ? styles.userText : styles.botText,
                      ]}
                    >
                      {message.text}
                    </Text>
                  </View>

                  {message.suggestedProgramIds?.map((programId) => {
                    const program = programs.find(
                      (item) => item.id === programId,
                    );
                    if (!program) return null;
                    return (
                      <TouchableOpacity
                        key={`${message.id}-${programId}`}
                        style={styles.matchCard}
                        activeOpacity={0.85}
                        onPress={() => handleSelectProgram(program.id)}
                        accessibilityLabel={`Open ${program.title}`}
                      >
                        <View style={styles.matchIcon}>
                          <Ionicons
                            name="document-text-outline"
                            size={18}
                            color={COLORS.primary}
                          />
                        </View>
                        <View style={styles.matchText}>
                          <Text style={styles.matchTitle} numberOfLines={2}>
                            {program.title}
                          </Text>
                          <Text style={styles.matchMeta}>
                            {program.benefit} • {program.metCount}/
                            {program.totalRules} rules met
                          </Text>
                        </View>
                        <Ionicons
                          name="chevron-forward"
                          size={18}
                          color={COLORS.primary}
                        />
                      </TouchableOpacity>
                    );
                  })}

                  <Text
                    style={[
                      styles.timestamp,
                      isUser ? styles.timestampRight : styles.timestampLeft,
                    ]}
                  >
                    {message.timestamp}
                  </Text>
                </View>
              );
            })}
          </ScrollView>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.quickScroll}
            contentContainerStyle={styles.quickRow}
            keyboardShouldPersistTaps="handled"
          >
            {QUICK_PROMPTS[chatLanguage].map((prompt) => (
              <TouchableOpacity
                key={prompt}
                style={styles.quickChip}
                onPress={() => handleSend(prompt)}
                activeOpacity={0.8}
              >
                <Text style={styles.quickText}>{prompt}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.composer}>
            <TextInput
              style={styles.input}
              value={input}
              onChangeText={setInput}
              placeholder={PLACEHOLDER[chatLanguage]}
              placeholderTextColor={COLORS.textMuted}
              onSubmitEditing={() => handleSend()}
              returnKeyType="send"
              multiline={false}
            />
            <TouchableOpacity
              style={styles.sendButton}
              onPress={() => handleSend()}
              activeOpacity={0.85}
              accessibilityLabel="Send message"
            >
              <Ionicons name="send" size={17} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.screenX,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    ...TYPOGRAPHY.cardTitle,
    color: COLORS.textPrimary,
  },
  headerSubtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  languageBar: {
    flexDirection: 'row',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.screenX,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  languageTab: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  languageTabActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  languageTabText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  languageTabTextActive: {
    color: COLORS.white,
    fontWeight: '700',
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    backgroundColor: COLORS.goldLight,
    paddingHorizontal: SPACING.screenX,
    paddingVertical: SPACING.md,
  },
  disclaimerText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.goldDark,
    flex: 1,
  },
  chatArea: {
    paddingHorizontal: SPACING.screenX,
    paddingTop: SPACING.base,
    paddingBottom: SPACING.base,
    gap: SPACING.md,
  },
  messageWrap: {
    maxWidth: '88%',
  },
  alignRight: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  alignLeft: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
  },
  bubble: {
    padding: SPACING.md,
    borderRadius: RADII.card,
  },
  userBubble: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 4,
  },
  botBubble: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderBottomLeftRadius: 4,
  },
  bubbleText: {
    fontSize: 13.5,
    lineHeight: 20,
  },
  userText: {
    color: COLORS.white,
  },
  botText: {
    color: COLORS.textPrimary,
  },
  timestamp: {
    fontSize: 10.5,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  timestampRight: {
    textAlign: 'right',
  },
  timestampLeft: {
    textAlign: 'left',
  },
  matchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1,
    borderColor: COLORS.primarySoft,
    borderRadius: RADII.card,
    padding: SPACING.md,
    marginTop: SPACING.sm,
    width: '100%',
  },
  matchIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchText: {
    flex: 1,
  },
  matchTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  matchMeta: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  quickScroll: {
    flexGrow: 0,
    flexShrink: 0,
  },
  quickRow: {
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.screenX,
    paddingVertical: SPACING.sm,
  },
  quickChip: {
    height: 40,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  quickText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.screenX,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  input: {
    flex: 1,
    minHeight: 48,
    backgroundColor: COLORS.background,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: RADII.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
