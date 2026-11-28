// src/pages/teachers/timetable/extended/index.jsx
import React, { useMemo, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Modal, Pressable, Alert,
} from 'react-native';
import { makeStyles } from './css.js';
import { useTheme } from '../../../theme/themeContext.jsx';
import Layout from '../../../layout.jsx';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';

/* -------------------- data -------------------- */

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const SESSIONS = [
  { id: 'w1', day: 0, slot: 'morning', time: '5:30–7:00 AM',  type: 'Morning Prep',  subject: 'Biology 10A', room: 'Lab 2', canSwap: true },
  { id: 'w3', day: 1, slot: 'morning', time: '5:30–7:00 AM',  type: 'Morning Prep',  subject: 'Biology 10B', room: 'Lab 2', canSwap: true },
  { id: 'w5', day: 2, slot: 'morning', time: '5:30–7:00 AM',  type: 'Morning Prep',  subject: 'Biology 11A', room: 'Rm 4',  canSwap: true },
  { id: 'w7', day: 4, slot: 'morning', time: '5:30–7:00 AM',  type: 'Morning Prep',  subject: 'Biology 10A', room: 'Lab 2', canSwap: true },

  { id: 'w2', day: 0, slot: 'evening', time: '7:30–9:00 PM',  type: 'Evening Prep',  subject: 'Biology 11A', room: 'Rm 4',  canSwap: true },
  { id: 'w4', day: 1, slot: 'evening', time: '7:30–9:00 PM',  type: 'Evening Prep',  subject: 'Biology 10A', room: 'Lab 2', canSwap: true },
  { id: 'w6', day: 3, slot: 'evening', time: '7:30–9:00 PM',  type: 'Evening Prep',  subject: 'Biology 10B', room: 'Lab 2', canSwap: true },

  { id: 'e1', day: 5, slot: 'am',  time: '8:00–10:00 AM',  type: 'Saturday Class', subject: 'Biology 11A', room: 'Rm 4',  canSwap: true },
  { id: 'e2', day: 5, slot: 'mid', time: '10:30–12:30 PM', type: 'Saturday Class', subject: 'Biology 10A', room: 'Lab 2', canSwap: true },
  { id: 'e3', day: 6, slot: 'pm',  time: '4:00–6:00 PM',   type: 'Sunday Prep',    subject: 'Biology 10B', room: 'Lab 2', canSwap: true },
];

const DUTY_ROSTER = [
  { id: 'd1', week: 'Nov 18–24',   teacher: 'You',           role: 'Academic Duty', days: 'Mon, Wed, Fri', area: 'Classrooms & Prep', weekend: false },
  { id: 'd2', week: 'Nov 18–24',   teacher: 'Mr. Kimani',    role: 'Dining Hall',   days: 'Tue, Thu',      area: 'Dining Hall',       weekend: false },
  { id: 'd3', week: 'Nov 18–24',   teacher: 'Ms. Achieng',   role: 'Weekend Duty',  days: 'Sat',           area: 'Whole School',      weekend: true  },
  { id: 'd4', week: 'Nov 18–24',   teacher: 'Mr. Otieno',    role: 'Weekend Duty',  days: 'Sun',           area: 'Whole School',      weekend: true  },
  { id: 'd5', week: 'Nov 25–Dec 1', teacher: 'You',          role: 'Weekend Duty',  days: 'Sat',           area: 'Whole School',      weekend: true  },
  { id: 'd6', week: 'Nov 25–Dec 1', teacher: 'Mrs. Wanjiru', role: 'Academic Duty', days: 'Mon, Tue, Thu', area: 'Classrooms & Prep', weekend: false },
];

/* -------------------- helpers -------------------- */

const TYPE_COLOR = {
  'Morning Prep':   '#e0a93a',
  'Evening Prep':   '#4d7cff',
  'Saturday Class': '#4caf7d',
  'Sunday Prep':    '#a26bff',
};

function sessionsForDay(day) {
  return SESSIONS.filter((s) => s.day === day);
}

function dutyForDay(dayIndex) {
  const label = DAY_LABELS[dayIndex];
  return DUTY_ROSTER.filter(
    (d) =>
      d.days.split(',').map((x) => x.trim()).includes(label) &&
      d.week === 'Nov 18–24'
  );
}

/* -------------------- shared day-detail renderer -------------------- */

function DayDetail({
  dayIndex,
  onSessionPress,
  onDutyPress,
  colors,
  styles,
}) {
  const sessions = sessionsForDay(dayIndex);
  const duties = dutyForDay(dayIndex);

  if (sessions.length === 0 && duties.length === 0) {
    return (
      <View style={styles.emptyCard}>
        <Text style={styles.emptyText}>Nothing scheduled on {DAYS[dayIndex]}</Text>
      </View>
    );
  }

  return (
    <View style={{ gap: 10 }}>
      {/* Sessions */}
      {sessions.length > 0 && (
        <>
          <Text style={styles.subSectionTitle}>
            SESSIONS · {sessions.length}
          </Text>
          {sessions.map((s) => {
            const tint = TYPE_COLOR[s.type] ?? colors.accent;
            return (
              <TouchableOpacity
                key={s.id}
                style={styles.sessionCard}
                onPress={() => onSessionPress(s)}
                activeOpacity={0.7}
              >
                <View style={styles.sessionLeft}>
                  <Text style={styles.sessionTime}>{s.time}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={[styles.typePill, { borderColor: tint }]}>
                    <Text style={[styles.typePillText, { color: tint }]}>
                      {s.type.toUpperCase()}
                    </Text>
                  </View>
                  <Text style={styles.sessionSubject}>{s.subject}</Text>
                  <Text style={styles.sessionRoom}>{s.room}</Text>
                </View>
                <Feather name="repeat" size={14} color={colors.accent} />
              </TouchableOpacity>
            );
          })}
        </>
      )}

      {/* Duties */}
      {duties.length > 0 && (
        <>
          <Text style={styles.subSectionTitle}>
            DUTY · {duties.length}
          </Text>
          {duties.map((d) => {
            const isMe = d.teacher === 'You';
            return (
              <TouchableOpacity
                key={d.id}
                style={[styles.dutyCard, isMe && styles.dutyCardMe]}
                onPress={() => isMe && onDutyPress(d)}
                activeOpacity={isMe ? 0.7 : 1}
              >
                <View style={styles.dutyHeader}>
                  <Text
                    style={[
                      styles.dutyTeacher,
                      isMe && { color: colors.accent },
                    ]}
                  >
                    {d.teacher}
                  </Text>
                  {isMe && (
                    <View style={styles.mePill}>
                      <Text style={styles.mePillText}>YOU</Text>
                    </View>
                  )}
                  {d.weekend && (
                    <View style={styles.weekendPill}>
                      <Text style={styles.weekendPillText}>WEEKEND</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.dutyRole}>{d.role}</Text>
                <Text style={styles.dutyDays}>{d.area}</Text>
              </TouchableOpacity>
            );
          })}
        </>
      )}
    </View>
  );
}

/* -------------------- views -------------------- */

function WeekGrid({ onSessionPress, colors, styles }) {
  return (
    <View style={styles.grid}>
      <View style={styles.gridHeaderRow}>
        <View style={styles.timeCol} />
        {DAYS.map((d) => (
          <View key={d} style={styles.dayHeader}>
            <Text style={styles.dayHeaderText}>{d}</Text>
          </View>
        ))}
      </View>

      {[
        { key: 'morning', label: 'MORNING', sub: '5:30–7:00' },
        { key: 'evening', label: 'EVENING', sub: '7:30–9:00' },
        { key: 'weekend', label: 'WEEKEND', sub: 'Sat / Sun' },
      ].map((slot) => (
        <View key={slot.key} style={styles.gridSlotRow}>
          <View style={styles.timeCol}>
            <Text style={styles.slotLabel}>{slot.label}</Text>
            <Text style={styles.slotTime}>{slot.sub}</Text>
          </View>
          {DAYS.map((_, dIdx) => {
            let sessions;
            if (slot.key === 'weekend') {
              sessions = sessionsForDay(dIdx).filter((s) =>
                ['am', 'mid', 'pm'].includes(s.slot)
              );
            } else {
              sessions = sessionsForDay(dIdx).filter(
                (s) => s.slot === slot.key
              );
            }
            return (
              <View key={dIdx} style={styles.cell}>
                {sessions.map((s) => (
                  <TouchableOpacity
                    key={s.id}
                    style={[
                      styles.miniBlock,
                      { borderLeftColor: TYPE_COLOR[s.type] },
                    ]}
                    onPress={() => onSessionPress(s)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.miniSubject} numberOfLines={2}>
                      {s.subject.replace('Biology ', 'Bio ')}
                    </Text>
                    <Text style={styles.miniRoom} numberOfLines={1}>
                      {s.room}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}

function DayView({
  selectedDay,
  onDayChange,
  onSessionPress,
  onDutyPress,
  colors,
  styles,
}) {
  return (
    <View style={{ gap: 12 }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.dayChips}
      >
        {DAYS.map((d, i) => {
          const active = i === selectedDay;
          return (
            <TouchableOpacity
              key={d}
              style={[styles.dayChip, active && styles.dayChipActive]}
              onPress={() => onDayChange(i)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.dayChipText,
                  active && styles.dayChipTextActive,
                ]}
              >
                {d}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <DayDetail
        dayIndex={selectedDay}
        onSessionPress={onSessionPress}
        onDutyPress={onDutyPress}
        colors={colors}
        styles={styles}
      />
    </View>
  );
}

function MonthCalendar({
  onDayPress,
  selectedDay,
  days,
  onSessionPress,
  onDutyPress,
  colors,
  styles,
}) {
  const cells = Array.from({ length: 35 });

  // Compute which weekday any calendar cell belongs to (Mon-based)
  const weekdayForCell = (idx) => idx % 7;
  const selectedDayIndex = days[selectedDay]?.dayIndex ?? null;

  return (
    <View style={styles.monthWrap}>
      <View style={styles.monthHeaderRow}>
        {DAYS.map((d) => (
          <Text key={d} style={styles.monthDayLabel}>
            {d}
          </Text>
        ))}
      </View>

      <View style={styles.monthGrid}>
        {cells.map((_, idx) => {
          const dayNum = idx - 3;
          const isToday = dayNum === 27;
          const valid = dayNum > 0 && dayNum <= 31;
          const isSelected = dayNum === selectedDay;
          const dayData = valid ? days[dayNum] : null;

          return (
            <TouchableOpacity
              key={idx}
              style={[
                styles.monthCell,
                isToday && styles.monthCellToday,
                isSelected && styles.monthCellSelected,
              ]}
              onPress={() => valid && onDayPress(dayNum)}
              activeOpacity={0.7}
            >
              {valid && (
                <>
                  <Text
                    style={[
                      styles.monthCellNum,
                      isToday && styles.monthCellNumToday,
                      isSelected && styles.monthCellNumSelected,
                    ]}
                  >
                    {dayNum}
                  </Text>
                  {dayData && (
                    <View style={styles.dotsRow}>
                      {dayData.sessions > 0 && (
                        <View
                          style={[
                            styles.dot,
                            { backgroundColor: colors.accent },
                          ]}
                        />
                      )}
                      {dayData.duty > 0 && (
                        <View
                          style={[
                            styles.dot,
                            { backgroundColor: '#e0a93a' },
                          ]}
                        />
                      )}
                    </View>
                  )}
                </>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ===== Selected day panel — full detail ===== */}
      <View style={styles.monthDayPanel}>
        <Text style={styles.monthDayPanelTitle}>
          {DAYS[selectedDayIndex ?? 0]} · NOV {selectedDay}
        </Text>

        {selectedDayIndex !== null ? (
          <DayDetail
            dayIndex={selectedDayIndex}
            onSessionPress={onSessionPress}
            onDutyPress={onDutyPress}
            colors={colors}
            styles={styles}
          />
        ) : (
          <Text style={styles.monthDayPanelEmpty}>
            Select a day to see the schedule
          </Text>
        )}
      </View>
    </View>
  );
}

/* -------------------- detail modal -------------------- */

function SessionDetail({ session, onClose, onSwap, colors, styles }) {
  if (!session) return null;
  const tint = TYPE_COLOR[session.type] ?? colors.accent;

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        <Pressable style={styles.modalSheet} onPress={() => {}}>
          <Text style={[styles.modalEyebrow, { color: tint }]}>
            {session.type.toUpperCase()}
          </Text>
          <Text style={styles.modalTitle}>{session.subject}</Text>
          <Text style={styles.modalMeta}>
            {DAYS[session.day]} · {session.time}
          </Text>
          <Text style={styles.modalMeta}>{session.room}</Text>

          <View style={styles.modalDivider} />

          <TouchableOpacity
            style={styles.modalAction}
            onPress={() => {
              onClose();
              onSwap(session);
            }}
            activeOpacity={0.7}
          >
            <Feather name="repeat" size={16} color={colors.fg} />
            <Text style={styles.modalActionText}>REQUEST SWAP</Text>
            <Ionicons
              name="chevron-forward"
              size={14}
              color={colors.fgMuted}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalClose}
            onPress={onClose}
            activeOpacity={0.7}
          >
            <Text style={styles.modalCloseText}>CLOSE</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

/* -------------------- screen -------------------- */

export default function TeacherExtendedTimetable({ navigation }) {
  const { colors } = useTheme();
  const styles = makeStyles(colors);

  const [view, setView] = useState('week');
  const [selectedDay, setSelectedDay] = useState(0);
  const [monthSelectedDay, setMonthSelectedDay] = useState(27);
  const [detail, setDetail] = useState(null);

  /* Build month map — for each day-of-month, map it to a weekday index
     (0=Mon..6=Sun) so we can render the full detail for any clicked day. */
  const MONTH_DAYS = useMemo(() => {
    const out = {};
    for (let d = 1; d <= 31; d++) {
      const weekdayIdx = (d - 1) % 7; // Nov 1 2026 = Sunday, but demo assumes Mon start
      const sessions = sessionsForDay(weekdayIdx).length;
      const duty = dutyForDay(weekdayIdx).length;
      out[d] = {
        dayIndex: weekdayIdx,
        sessions,
        duty,
        // Skip rendering dots for empty days? Keep for consistency
      };
    }
    return out;
  }, []);

  const openDetail = (s) => setDetail(s);
  const closeDetail = () => setDetail(null);

  const handleSwap = (session) => {
    Alert.alert(
      'Request swap',
      `Ask another teacher to cover your ${session.type} on ${DAYS[session.day]} (${session.time})?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Choose Teacher',
          onPress: () => Alert.alert('Swap', 'Pick a colleague from the list'),
        },
      ]
    );
  };

  const handleDutySwap = (duty) => {
    Alert.alert(
      'Swap duty',
      `Request someone to cover your ${duty.role} on ${duty.days}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Request',
          onPress: () =>
            Alert.alert('Request sent', 'Your HoD and Deputy will be notified'),
        },
      ]
    );
  };

  return (
    <Layout>
      <View style={styles.page}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation?.goBack()}
            hitSlop={8}
          >
            <Ionicons name="chevron-back" size={22} color={colors.fg} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>EXTENDED TIMETABLE</Text>
          <View style={{ width: 22 }} />
        </View>

        <Text style={styles.weekLabel}>NOV 18 – 24, 2026</Text>

        <View style={styles.toggleRow}>
          {['week', 'day', 'month'].map((v) => {
            const active = view === v;
            return (
              <TouchableOpacity
                key={v}
                style={[styles.toggleBtn, active && styles.toggleBtnActive]}
                onPress={() => setView(v)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.toggleText,
                    active && styles.toggleTextActive,
                  ]}
                >
                  {v.toUpperCase()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {view === 'week' && (
            <WeekGrid
              onSessionPress={openDetail}
              colors={colors}
              styles={styles}
            />
          )}
          {view === 'day' && (
            <DayView
              selectedDay={selectedDay}
              onDayChange={setSelectedDay}
              onSessionPress={openDetail}
              onDutyPress={handleDutySwap}
              colors={colors}
              styles={styles}
            />
          )}
          {view === 'month' && (
            <MonthCalendar
              onDayPress={setMonthSelectedDay}
              selectedDay={monthSelectedDay}
              days={MONTH_DAYS}
              onSessionPress={openDetail}
              onDutyPress={handleDutySwap}
              colors={colors}
              styles={styles}
            />
          )}
        </ScrollView>

        <SessionDetail
          session={detail}
          onClose={closeDetail}
          onSwap={handleSwap}
          colors={colors}
          styles={styles}
        />
      </View>
    </Layout>
  );
}