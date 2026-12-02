/**
 * Qualifil Resident Mobile design tokens.
 * Palette ratio: 70% #2562dd / 15% #d81522 / 15% #f8ba09.
 * Spacing follows the mandatory 8pt grid from DESIGN_SYSTEM.md.
 */

export const COLORS = {
  primary: '#2562dd',
  primaryDark: '#1b49a8',
  primaryLight: '#eef3fd',
  primarySoft: '#dbe6fc',

  crimson: '#d81522',
  crimsonLight: '#fdecee',

  gold: '#f8ba09',
  goldDark: '#9a7000',
  goldLight: '#fef8e6',

  background: '#f6f8fc',
  surface: '#ffffff',
  border: '#e4e9f2',
  textPrimary: '#0f172a',
  textSecondary: '#475569',
  textMuted: '#94a3b8',
  white: '#ffffff',
  success: '#16a34a',
  successLight: '#dcfce7',
  backdrop: 'rgba(15, 23, 42, 0.45)',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  screenX: 20,
  cardPad: 20,
  sectionGap: 24,
  xl: 32,
  bottomSafe: 116,
  navBottom: 20,
  chatBottom: 100,
} as const;

export const RADII = {
  sm: 10,
  md: 14,
  base: 16,
  card: 18,
  hero: 24,
  pill: 999,
} as const;

export const TYPOGRAPHY = {
  heroTitle: {
    fontSize: 24,
    fontWeight: '800' as const,
    lineHeight: 30,
    letterSpacing: -0.4,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '800' as const,
    lineHeight: 28,
    letterSpacing: -0.3,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700' as const,
    lineHeight: 22,
    letterSpacing: -0.2,
  },
  cardTitle: {
    fontSize: 15.5,
    fontWeight: '700' as const,
    lineHeight: 21,
    letterSpacing: -0.1,
  },
  body: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 21,
  },
  caption: {
    fontSize: 12.5,
    fontWeight: '500' as const,
    lineHeight: 18,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700' as const,
    lineHeight: 14,
    letterSpacing: 0.8,
  },
} as const;

export const SHADOWS = {
  card: {
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  hero: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  },
  nav: {
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 18,
    elevation: 8,
  },
  widget: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
    elevation: 10,
  },
  modal: {
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 16,
  },
} as const;

export const SECTION_GAP = SPACING.sectionGap;
