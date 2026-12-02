import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, RADII, SHADOWS, SPACING } from '../theme/tokens';
import { TabName } from '../types/prototype';
import { usePrototype } from '../context/PrototypeContext';

interface NavItem {
  key: TabName;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconOutline: keyof typeof Ionicons.glyphMap;
}

const NAV_ITEMS: NavItem[] = [
  { key: 'Home', label: 'Home', icon: 'home', iconOutline: 'home-outline' },
  {
    key: 'Programs',
    label: 'Programs',
    icon: 'grid',
    iconOutline: 'grid-outline',
  },
  { key: 'History', label: 'History', icon: 'time', iconOutline: 'time-outline' },
  {
    key: 'Profile',
    label: 'Profile',
    icon: 'person',
    iconOutline: 'person-outline',
  },
];

export const FloatingNavBar: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { activeTab, setTab } = usePrototype();

  return (
    <View
      style={[styles.container, { bottom: SPACING.navBottom + insets.bottom }]}
      accessibilityRole="tablist"
    >
      {NAV_ITEMS.map((item) => {
        const active = activeTab === item.key;
        return (
          <TouchableOpacity
            key={item.key}
            style={[styles.item, active && styles.itemActive]}
            onPress={() => setTab(item.key)}
            activeOpacity={0.8}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityLabel={`${item.label} tab`}
          >
            <Ionicons
              name={active ? item.icon : item.iconOutline}
              size={21}
              color={active ? COLORS.primary : COLORS.textMuted}
            />
            <Text style={[styles.label, active && styles.labelActive]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 24,
    right: 24,
    height: 66,
    borderRadius: 33,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 6,
    zIndex: 10,
    ...SHADOWS.nav,
  },
  item: {
    flex: 1,
    minHeight: 44,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 6,
  },
  itemActive: {
    backgroundColor: COLORS.primaryLight,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  labelActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});
