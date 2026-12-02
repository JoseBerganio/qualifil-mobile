import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADII } from '../theme/tokens';

interface Props {
  size?: 'large' | 'compact';
}

export const LogoCircle: React.FC<Props> = ({ size = 'compact' }) => {
  const isLarge = size === 'large';

  return (
    <View
      style={[
        styles.circle,
        isLarge ? styles.circleLarge : styles.circleCompact,
      ]}
      accessibilityRole="image"
      accessibilityLabel="Qualifil logo"
    >
      <Text style={isLarge ? styles.labelLarge : styles.labelCompact}>
        logo
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  circle: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleLarge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2.5,
  },
  circleCompact: {
    width: 38,
    height: 38,
    borderRadius: RADII.pill,
    borderWidth: 1.5,
  },
  labelLarge: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  labelCompact: {
    color: COLORS.white,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.1,
  },
});
