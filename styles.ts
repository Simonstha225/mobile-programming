import { StyleSheet, Platform } from 'react-native';

// ─── Design Tokens ─────────────────────────────────────────────────────────
const C = {
  // Brand
  green: '#2D6A4F',
  greenLight: '#52B788',
  greenPale: '#D8F3DC',
  greenMid: '#40916C',

  // Neutrals
  bg: '#FAFAF7',
  surface: '#FFFFFF',
  border: '#EBEBDF',
  borderLight: '#F3F3EC',

  // Text
  text: '#1A1A14',
  textMid: '#4A4A3A',
  textLight: '#8A8A7A',
  textXLight: '#AFAFA0',

  // Semantic
  amber: '#F4A261',
  amberPale: '#FFF3E8',
  red: '#E63946',
  redPale: '#FFF0F0',
  blue: '#457B9D',
  bluePale: '#EBF4FF',

  // Misc
  white: '#FFFFFF',
  shadow: 'rgba(45, 106, 79, 0.08)',
};

const F = {
  xs: 11,
  sm: 12,
  base: 14,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 30,
};

const shadow = {
  shadowColor: C.shadow,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 1,
  shadowRadius: 8,
  elevation: 3,
};

const shadowSm = {
  shadowColor: C.shadow,
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 1,
  shadowRadius: 4,
  elevation: 2,
};

// ─── Styles ────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({

  // ── Root layout
  root: {
    flex: 1,
    backgroundColor: C.bg,
  },
  screenWrapper: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: C.bg,
  },
  screenContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  bottomPad: {
    height: 24,
  },

  // ── Tab bar
  tabBar: {
    flexDirection: 'row',
    backgroundColor: C.surface,
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
    paddingTop: 10,
    paddingHorizontal: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  tabIconWrapper: {
    width: 40,
    height: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconActive: {
    backgroundColor: C.greenPale,
  },
  tabIcon: {
    fontSize: 18,
  },
  tabLabel: {
    fontSize: F.xs,
    color: C.textLight,
    fontWeight: '400',
  },
  tabLabelActive: {
    color: C.green,
    fontWeight: '600',
  },

  // ── Home: header
  homeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: {
    fontSize: F.lg,
    fontWeight: '700',
    color: C.text,
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  locationPin: {
    fontSize: 12,
  },
  locationText: {
    fontSize: F.sm,
    color: C.textMid,
    fontWeight: '500',
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: C.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: C.border,
    ...shadowSm,
  },
  notifIcon: {
    fontSize: 18,
  },
  notifBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: C.red,
    borderWidth: 1.5,
    borderColor: C.surface,
  },

  // ── Home: hero banner
  heroBanner: {
    backgroundColor: C.green,
    borderRadius: 20,
    padding: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    ...shadow,
  },
  heroLeft: {
    flex: 1,
  },
  heroEyebrow: {
    fontSize: F.xs,
    color: C.greenPale,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  heroTitle: {
    fontSize: F.xl,
    fontWeight: '800',
    color: C.white,
    lineHeight: 28,
    marginBottom: 14,
    letterSpacing: -0.4,
  },
  heroBtn: {
    backgroundColor: C.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 30,
    alignSelf: 'flex-start',
  },
  heroBtnText: {
    fontSize: F.sm,
    fontWeight: '700',
    color: C.green,
  },
  heroEmoji: {
    fontSize: 64,
    marginLeft: 8,
  },

  // ── Home: stats row
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: C.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: C.border,
    ...shadowSm,
  },
  statCardMid: {
    backgroundColor: C.greenPale,
    borderColor: '#B7E4C7',
  },
  statValue: {
    fontSize: F.lg,
    fontWeight: '800',
    color: C.text,
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  statLabel: {
    fontSize: F.xs,
    color: C.textLight,
    lineHeight: 15,
  },

  // ── Section header
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: F.md,
    fontWeight: '700',
    color: C.text,
    letterSpacing: -0.2,
  },
  seeAll: {
    fontSize: F.sm,
    color: C.green,
    fontWeight: '600',
  },

  // ── Quick reorder scroll
  quickScroll: {
    marginLeft: -20,
    paddingLeft: 20,
    marginBottom: 24,
  },
  quickCard: {
    width: 110,
    backgroundColor: C.surface,
    borderRadius: 16,
    padding: 12,
    marginRight: 10,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    ...shadowSm,
    position: 'relative',
  },
  quickTag: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: C.greenPale,
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  quickTagText: {
    fontSize: 9,
    fontWeight: '700',
    color: C.greenMid,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  quickEmoji: {
    fontSize: 32,
    marginTop: 8,
    marginBottom: 6,
  },
  quickName: {
    fontSize: F.sm,
    fontWeight: '700',
    color: C.text,
    marginBottom: 1,
  },
  quickNepali: {
    fontSize: F.xs,
    color: C.textLight,
    marginBottom: 4,
  },
  quickPrice: {
    fontSize: F.xs,
    fontWeight: '600',
    color: C.green,
    marginBottom: 8,
  },
  quickAddBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: C.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickAddText: {
    fontSize: 18,
    color: C.white,
    fontWeight: '300',
    lineHeight: 22,
  },

  // ── Vendor card
  vendorCard: {
    backgroundColor: C.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: C.border,
    ...shadow,
  },
  vendorCardTop: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  vendorEmoji: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: C.greenPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vendorEmojiText: {
    fontSize: 24,
  },
  vendorInfo: {
    flex: 1,
  },
  vendorNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 3,
  },
  vendorName: {
    fontSize: F.base,
    fontWeight: '700',
    color: C.text,
    letterSpacing: -0.2,
  },
  openDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: C.greenLight,
  },
  closedDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: C.textXLight,
  },
  vendorLocation: {
    fontSize: F.xs,
    color: C.textLight,
    marginBottom: 6,
  },
  vendorMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  vendorRating: {
    fontSize: F.sm,
    fontWeight: '700',
    color: C.amber,
  },
  vendorReviews: {
    fontSize: F.xs,
    color: C.textLight,
  },
  vendorBadge: {
    marginLeft: 4,
    backgroundColor: C.amberPale,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  vendorBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: C.amber,
  },
  vendorCardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: C.borderLight,
    paddingTop: 10,
  },
  vendorItemCount: {
    fontSize: F.xs,
    color: C.textLight,
    fontWeight: '500',
  },
  vendorOrderBtn: {
    backgroundColor: C.green,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 10,
  },
  vendorOrderBtnText: {
    fontSize: F.sm,
    fontWeight: '700',
    color: C.white,
  },

  // ── Status pills
  pill: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 4,
  },
  pillText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  pillDelivered: { backgroundColor: C.greenPale },
  pillTextDelivered: { color: C.greenMid },
  pillPreparing: { backgroundColor: C.amberPale },
  pillTextPreparing: { color: C.amber },
  pillReady: { backgroundColor: C.bluePale },
  pillTextReady: { color: C.blue },

  // ── Order card
  orderCard: {
    backgroundColor: C.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: C.border,
    ...shadowSm,
  },
  orderCardLeft: {
    flexDirection: 'row',
    gap: 12,
    flex: 1,
    alignItems: 'flex-start',
  },
  orderEmoji: {
    fontSize: 28,
    marginTop: 2,
  },
  orderVendor: {
    fontSize: F.base,
    fontWeight: '700',
    color: C.text,
    marginBottom: 3,
    letterSpacing: -0.2,
  },
  orderItems: {
    fontSize: F.xs,
    color: C.textLight,
    marginBottom: 3,
    maxWidth: 180,
  },
  orderDate: {
    fontSize: F.xs,
    color: C.textMid,
    fontWeight: '500',
  },
  orderCardRight: {
    alignItems: 'flex-end',
  },
  orderTotal: {
    fontSize: F.base,
    fontWeight: '800',
    color: C.text,
    letterSpacing: -0.2,
  },

  // ── Orders screen: active order banner
  activeOrderBanner: {
    backgroundColor: C.green,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    ...shadow,
  },
  activeOrderLeft: {
    flex: 1,
  },
  activeOrderLabel: {
    fontSize: F.xs,
    color: C.greenPale,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 5,
  },
  activeOrderVendor: {
    fontSize: F.lg,
    fontWeight: '800',
    color: C.white,
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  activeOrderInfo: {
    fontSize: F.sm,
    color: '#B7E4C7',
    fontWeight: '500',
  },
  activeOrderRight: {
    alignItems: 'center',
    gap: 6,
  },
  activeOrderEmoji: {
    fontSize: 40,
  },
  activeOrderStatus: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  activeOrderStatusText: {
    fontSize: F.xs,
    fontWeight: '700',
    color: C.white,
  },

  // ── Page title
  pageTitle: {
    fontSize: F.xxl,
    fontWeight: '800',
    color: C.text,
    marginBottom: 20,
    letterSpacing: -0.5,
  },

  // ── Vendors: filter chips
  filterScroll: {
    marginLeft: -20,
    paddingLeft: 20,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: C.green,
    borderColor: C.green,
  },
  filterChipText: {
    fontSize: F.sm,
    fontWeight: '600',
    color: C.textMid,
  },
  filterChipTextActive: {
    color: C.white,
  },

  // ── Profile header
  profileHeader: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
    backgroundColor: C.surface,
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: C.border,
    ...shadow,
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: C.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: F.xxl,
    fontWeight: '800',
    color: C.white,
  },
  profileName: {
    fontSize: F.lg,
    fontWeight: '800',
    color: C.text,
    marginBottom: 2,
    letterSpacing: -0.3,
  },
  profilePhone: {
    fontSize: F.sm,
    color: C.textLight,
    marginBottom: 2,
  },
  profileLocation: {
    fontSize: F.xs,
    color: C.textMid,
    fontWeight: '500',
  },

  // ── Profile: subscription banner
  subBanner: {
    backgroundColor: C.greenPale,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#B7E4C7',
  },
  subTitle: {
    fontSize: F.base,
    fontWeight: '700',
    color: C.green,
    marginBottom: 3,
  },
  subDesc: {
    fontSize: F.xs,
    color: C.greenMid,
    maxWidth: 210,
    lineHeight: 15,
  },
  subEditBtn: {
    backgroundColor: C.green,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
  },
  subEditText: {
    fontSize: F.sm,
    fontWeight: '700',
    color: C.white,
  },

  // ── Profile: menu items
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.surface,
    borderRadius: 14,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: C.border,
    gap: 12,
  },
  menuIcon: {
    fontSize: 20,
    width: 28,
    textAlign: 'center',
  },
  menuText: {
    flex: 1,
  },
  menuLabel: {
    fontSize: F.base,
    fontWeight: '600',
    color: C.text,
  },
  menuSub: {
    fontSize: F.xs,
    color: C.textLight,
    marginTop: 1,
  },
  menuArrow: {
    fontSize: 18,
    color: C.textLight,
    fontWeight: '300',
  },
});

export default styles;
