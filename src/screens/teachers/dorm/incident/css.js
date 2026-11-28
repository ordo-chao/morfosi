// src/pages/teachers/dorm/incidents/css.js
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

  banner: {
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: c.border, backgroundColor: c.surface,
  },
  bannerLabel: {
    fontFamily: 'monospace', fontSize: 10, letterSpacing: 2,
    fontWeight: '900', color: c.accent, marginBottom: 4,
  },
  bannerMeta: { fontFamily: 'monospace', fontSize: 11, color: c.fgMuted },

  scrollContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 40, gap: 10 },

  /* Filters */
  filterRow: { flexDirection: 'row', gap: 6 },
  filterChip: {
    flex: 1, paddingVertical: 8, alignItems: 'center',
    borderWidth: 1, borderColor: c.border, backgroundColor: c.surface,
  },
  filterChipActive: { borderColor: c.accent, backgroundColor: c.accent },
  filterChipText: {
    fontFamily: 'monospace', fontSize: 10, letterSpacing: 1,
    fontWeight: '900', color: c.fgMuted,
  },
  filterChipTextActive: { color: c.accentContrast },

  /* Search */
  searchRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    paddingHorizontal: 12, paddingVertical: 10,
    borderWidth: 1, borderColor: c.border, backgroundColor: c.surface,
  },
  searchInput: { flex: 1, color: c.fg, fontSize: 13, fontFamily: 'monospace', padding: 0 },

  /* Incident card */
  card: {
    padding: 12, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface, gap: 6,
  },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  severityPill: { paddingVertical: 2, paddingHorizontal: 8, borderWidth: 1 },
  severityPillText: {
    fontFamily: 'monospace', fontSize: 9, letterSpacing: 1, fontWeight: '900',
  },
  statusPill: { paddingVertical: 2, paddingHorizontal: 8, borderWidth: 1 },
  statusPillText: {
    fontFamily: 'monospace', fontSize: 9, letterSpacing: 1, fontWeight: '900',
  },
  title: { fontSize: 14, fontWeight: '900', color: c.fg, lineHeight: 18 },
  type: {
    fontFamily: 'monospace', fontSize: 9, letterSpacing: 1.2,
    fontWeight: '900', color: c.accent, marginTop: 2,
  },
  meta: { fontFamily: 'monospace', fontSize: 10, color: c.fgMuted, marginTop: 2 },

  /* Form */
  sectionLabel: {
    fontFamily: 'monospace', fontSize: 10, letterSpacing: 1.5,
    fontWeight: '900', color: c.accent, marginTop: 8, marginBottom: 4,
  },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: {
    paddingVertical: 6, paddingHorizontal: 10,
    borderWidth: 1, borderColor: c.border, backgroundColor: c.surface,
  },
  chipActive: { borderColor: c.accent, backgroundColor: c.accent },
  chipText: {
    fontFamily: 'monospace', fontSize: 10, letterSpacing: 1,
    fontWeight: '900', color: c.fgMuted,
  },
  chipTextActive: { color: c.accentContrast },

  input: {
    borderWidth: 1, borderColor: c.border, backgroundColor: c.surface,
    color: c.fg, fontFamily: 'monospace', fontSize: 13,
    paddingHorizontal: 12, paddingVertical: 10,
  },
  inputMultiline: { minHeight: 110, paddingTop: 12 },

  saveBtn: {
    paddingVertical: 14, alignItems: 'center', marginTop: 12,
    borderWidth: 1, borderColor: c.buttonBg, backgroundColor: c.buttonBg,
  },
  saveBtnText: {
    fontFamily: 'monospace', fontSize: 11, letterSpacing: 1.5,
    fontWeight: 'bold', color: c.buttonFg,
  },

  empty: { alignItems: 'center', paddingVertical: 40, gap: 8 },
  emptyText: { fontSize: 14, fontWeight: '700', color: c.fg },
});