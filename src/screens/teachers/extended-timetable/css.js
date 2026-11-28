// src/pages/teachers/timetable/extended/css.js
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

  weekLabel: {
    fontFamily: 'monospace', fontSize: 10, letterSpacing: 1.5,
    color: c.fgMuted, textAlign: 'center', paddingVertical: 10,
  },

  toggleRow: {
    flexDirection: 'row', alignSelf: 'center', gap: 6, marginBottom: 12,
  },
  toggleBtn: {
    borderWidth: 1, borderColor: c.border,
    paddingVertical: 6, paddingHorizontal: 14,
  },
  toggleBtnActive: { backgroundColor: c.accent, borderColor: c.accent },
  toggleText: {
    fontFamily: 'monospace', fontSize: 10, letterSpacing: 1.2, color: c.fgMuted,
  },
  toggleTextActive: { color: c.accentContrast, fontWeight: 'bold' },

  scrollContent: { paddingHorizontal: 12, paddingBottom: 40 },

  sectionTitle: {
    fontFamily: 'monospace', fontSize: 10, letterSpacing: 2,
    fontWeight: '900', color: c.accent, marginTop: 8, marginBottom: 4,
  },

  /* ===== WEEK GRID ===== */
  grid: { borderWidth: 1, borderColor: c.border, backgroundColor: c.surface },
  gridHeaderRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: c.border },
  timeCol: {
    width: 64, paddingVertical: 8, paddingHorizontal: 4,
    alignItems: 'center', justifyContent: 'center',
    borderRightWidth: 1, borderRightColor: c.border,
  },
  slotLabel: {
    fontFamily: 'monospace', fontSize: 8, letterSpacing: 0.8,
    fontWeight: '900', color: c.accent, textAlign: 'center',
  },
  slotTime: {
    fontFamily: 'monospace', fontSize: 8, color: c.fgMuted,
    textAlign: 'center', marginTop: 2,
  },
  dayHeader: {
    flex: 1, paddingVertical: 8, alignItems: 'center',
    borderRightWidth: 1, borderRightColor: c.border,
  },
  dayHeaderText: {
    fontFamily: 'monospace', fontSize: 9, letterSpacing: 0.8,
    fontWeight: '900', color: c.fgMuted,
  },
  gridSlotRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: c.border },
  cell: {
    flex: 1, minHeight: 72, padding: 3,
    borderRightWidth: 1, borderRightColor: c.border,
    gap: 3,
  },
  miniBlock: {
    borderLeftWidth: 2, paddingHorizontal: 4, paddingVertical: 4,
    backgroundColor: c.bg,
  },
  miniSubject: { fontSize: 9, fontWeight: '900', color: c.fg, lineHeight: 12 },
  miniRoom: { fontFamily: 'monospace', fontSize: 8, color: c.fgMuted, marginTop: 2 },

  /* ===== DAY VIEW ===== */
  dayChips: { gap: 6, paddingVertical: 4 },
  dayChip: {
    paddingVertical: 6, paddingHorizontal: 12,
    borderWidth: 1, borderColor: c.border, backgroundColor: c.surface,
  },
  dayChipActive: { borderColor: c.accent, backgroundColor: c.accent },
  dayChipText: {
    fontFamily: 'monospace', fontSize: 10, letterSpacing: 1,
    fontWeight: '900', color: c.fgMuted,
  },
  dayChipTextActive: { color: c.accentContrast },

  sessionCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    padding: 12, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface,
  },
  sessionLeft: { width: 80 },
  sessionTime: {
    fontFamily: 'monospace', fontSize: 10, color: c.fgMuted, fontWeight: '700',
  },
  typePill: {
    alignSelf: 'flex-start', paddingVertical: 1, paddingHorizontal: 6,
    borderWidth: 1, marginBottom: 4,
  },
  typePillText: { fontFamily: 'monospace', fontSize: 8, letterSpacing: 1, fontWeight: '900' },
  sessionSubject: { fontSize: 12, fontWeight: '700', color: c.fg },
  sessionRoom: { fontFamily: 'monospace', fontSize: 10, color: c.fgMuted, marginTop: 2 },

  emptyCard: {
    padding: 24, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: 'monospace', fontSize: 11, color: c.fgMuted,
  },

  /* ===== DUTY ===== */
  dutyBlock: { borderWidth: 1, borderColor: c.border, backgroundColor: c.surface },
  dutyCard: {
    paddingHorizontal: 12, paddingVertical: 12,
    borderWidth: 1, borderColor: c.border, backgroundColor: c.surface, gap: 4,
  },
  dutyCardMe: {
    backgroundColor: c.surfaceHi, borderLeftWidth: 3, borderLeftColor: c.accent,
  },
  dutyHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dutyTeacher: { fontSize: 13, fontWeight: '900', color: c.fg },
  mePill: {
    paddingVertical: 1, paddingHorizontal: 5,
    borderWidth: 1, borderColor: c.accent,
  },
  mePillText: {
    fontFamily: 'monospace', fontSize: 7, letterSpacing: 1,
    fontWeight: '900', color: c.accent,
  },
  weekendPill: {
    paddingVertical: 1, paddingHorizontal: 5,
    borderWidth: 1, borderColor: '#e0a93a',
  },
  weekendPillText: {
    fontFamily: 'monospace', fontSize: 7, letterSpacing: 1,
    fontWeight: '900', color: '#e0a93a',
  },
  dutyRole: { fontSize: 12, fontWeight: '700', color: c.fg },
  dutyDays: { fontFamily: 'monospace', fontSize: 10, color: c.fgMuted, marginTop: 2 },

  /* ===== MONTH GRID ===== */
  monthWrap: { borderWidth: 1, borderColor: c.border, backgroundColor: c.surface },
  monthHeaderRow: {
    flexDirection: 'row', paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: c.border,
  },
  monthDayLabel: {
    flex: 1, textAlign: 'center',
    fontFamily: 'monospace', fontSize: 8, letterSpacing: 0.8,
    color: c.fgMuted, fontWeight: '900',
  },
  monthGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  monthCell: {
    width: '14.2857%', aspectRatio: 1,
    alignItems: 'center', justifyContent: 'center', padding: 4,
  },
  monthCellToday: { backgroundColor: c.surfaceHi },
  monthCellSelected: { borderWidth: 1.5, borderColor: c.accent },
  monthCellNum: {
    fontFamily: 'monospace', fontSize: 11, color: c.fg,
  },
  monthCellNumToday: { color: c.accent, fontWeight: '900' },
  monthCellNumSelected: { color: c.accent },
  dotsRow: { flexDirection: 'row', gap: 2, marginTop: 3 },
  dot: { width: 4, height: 4, borderRadius: 2 },
  monthDayPanel: {
    borderTopWidth: 1, borderTopColor: c.border, padding: 14, gap: 4,
  },
  monthDayPanelTitle: {
    fontFamily: 'monospace', fontSize: 10, letterSpacing: 1.5,
    fontWeight: '900', color: c.fgMuted, marginBottom: 6,
  },
  monthDayPanelRow: { fontSize: 13, color: c.fg },
  monthDayPanelEmpty: {
    fontSize: 13, color: c.fgMuted, fontStyle: 'italic',
  },

  /* ===== MODAL ===== */
  modalBackdrop: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: c.bg, borderTopWidth: 1, borderTopColor: c.border,
    padding: 24, gap: 8,
  },
  modalEyebrow: {
    fontFamily: 'monospace', fontSize: 10, letterSpacing: 2,
    fontWeight: '900', marginBottom: 4,
  },
  modalTitle: { fontSize: 20, fontWeight: '900', color: c.fg, letterSpacing: -0.3 },
  modalMeta: { fontSize: 13, color: c.fgMuted },
  modalDivider: { height: 1, backgroundColor: c.border, marginVertical: 16 },
  modalAction: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.border,
  },
  modalActionText: {
    flex: 1, fontFamily: 'monospace', fontSize: 11, letterSpacing: 1.2,
    color: c.fg, fontWeight: '700',
  },
  modalClose: {
    marginTop: 12, paddingVertical: 14, alignItems: 'center',
    backgroundColor: c.buttonBg,
  },
  modalCloseText: {
    fontFamily: 'monospace', fontSize: 11, letterSpacing: 1.5,
    fontWeight: 'bold', color: c.buttonFg,
  },
  subSectionTitle: {
  fontFamily: 'monospace',
  fontSize: 9,
  letterSpacing: 1.5,
  fontWeight: '900',
  color: c.fgMuted,
  marginTop: 4,
  marginBottom: 4,
},
});