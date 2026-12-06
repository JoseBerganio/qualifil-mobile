import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { COLORS, RADII } from '../theme/tokens';

const LOGO = require('../../assets/754147c9-765f-42fe-8254-a86b81b0b1d8_removalai_preview.png');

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
      <Image source={LOGO} style={styles.image} resizeMode="cover" />
    </View>
  );
};

const styles = StyleSheet.create({
  circle: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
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
  image: {
    width: '100%',
    height: '100%',
  },
});
