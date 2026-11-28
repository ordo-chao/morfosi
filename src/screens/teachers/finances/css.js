// src/pages/teachers/finances/css.js
import { StyleSheet } from 'react-native';

export const makeStyles = (c) => StyleSheet.create({
  page: { flex: 1, backgroundColor: c.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: c.border,
  },
  headerTitle: {
    flex: 1, fontFamily: 'monospace', fontSize: 12, letterSpacing: 2,
    fontWeight: '900', color: c.fg, textAlign: 'center',
  },

  tabsRow: { paddingHorizontal: 12, paddingVertical: 8, gap: 6, borderBottomWidth: 1, borderBottomColor: c.border, backgroundColor: c.surface },
  tab: { paddingVertical: 8, paddingHorizontal: 14, borderWidth: 1, borderColor: c.border, backgroundColor: c.bg },
  tabActive: { borderColor: c.accent, backgroundColor: c.accent },
  tabText: { fontFamily: 'monospace', fontSize: 10, letterSpacing: 1, fontWeight: '900', color: c.fgMuted },
  tabTextActive: { color: c.accentContrast },

  scrollContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 40, gap: 12 },
  sectionTitle: { fontFamily: 'monospace', fontSize: 10, letterSpacing: 2, fontWeight: '900', color: c.accent, marginTop: 8, marginBottom: 4 },

  balanceRow: { flexDirection: 'row', gap: 8 },
  balanceCard: { flex: 1, padding: 16, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface, gap: 4 },
  balanceLabel: { fontFamily: 'monospace', fontSize: 9, letterSpacing: 1.2, fontWeight: '900', color: c.fgMuted },
  balanceAmount: { fontSize: 20, fontWeight: '900', color: c.fg },

  withdrawBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, marginTop: 8, backgroundColor: c.buttonBg, borderWidth: 1, borderColor: c.buttonBg },
  withdrawBtnText: { fontFamily: 'monospace', fontSize: 11, letterSpacing: 1.2, fontWeight: 'bold', color: c.buttonFg },

  breakdownBlock: { borderWidth: 1, borderColor: c.border, backgroundColor: c.surface, padding: 12, gap: 10 },
  breakdownRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  breakdownDot: { width: 8, height: 8, borderRadius: 4 },
  breakdownLabel: { flex: 1, fontSize: 13, color: c.fg },
  breakdownValue: { fontFamily: 'monospace', fontSize: 12, fontWeight: '900', color: c.fg },

  noteBlock: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, padding: 12, marginTop: 8, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface },
  noteText: { flex: 1, fontFamily: 'monospace', fontSize: 10, color: c.fgMuted, lineHeight: 15 },

  listBlock: { borderWidth: 1, borderColor: c.border, backgroundColor: c.surface },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.border },
  rowIcon: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: c.border, backgroundColor: c.bg },
  rowTitle: { fontSize: 13, fontWeight: '700', color: c.fg },
  rowMeta: { fontFamily: 'monospace', fontSize: 10, color: c.fgMuted, marginTop: 2 },
  rowAmount: { fontFamily: 'monospace', fontSize: 13, fontWeight: '900', color: c.fg },
  rowStatus: { fontFamily: 'monospace', fontSize: 9, fontWeight: '900', marginTop: 2 },
  statusPill: { paddingVertical: 1, paddingHorizontal: 6, borderWidth: 1, marginTop: 4 },
  statusPillText: { fontFamily: 'monospace', fontSize: 8, letterSpacing: 1, fontWeight: '900' },

  inquiryBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, marginTop: 8, borderWidth: 1, borderColor: c.accent, backgroundColor: c.surface },
  inquiryBtnText: { fontFamily: 'monospace', fontSize: 11, letterSpacing: 1.2, fontWeight: '900', color: c.accent },

  empty: { paddingVertical: 24, alignItems: 'center' },
  emptyText: { fontFamily: 'monospace', fontSize: 11, color: c.fgMuted },
});