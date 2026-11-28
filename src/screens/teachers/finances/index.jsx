// src/pages/teachers/finances/index.jsx
import React, { useMemo, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Alert,
} from 'react-native';
import { makeStyles } from './css.js';
import { useTheme } from '../../../theme/themeContext.jsx';
import Layout from '../../../layout.jsx';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';

/* -------------------- data -------------------- */

const BALANCES = {
  available: 24500,
  pending: 8200,
  currency: 'KES',
};

const EARNINGS = [
  { id: 'e1', source: 'Tuition · Biology 10A',        type: 'tuition',   amount: 4800,  date: 'Nov 22', status: 'credited' },
  { id: 'e2', source: 'Trip allowance · Nairobi Museum', type: 'allowance', amount: 2500, date: 'Nov 18', status: 'credited' },
  { id: 'e3', source: 'Tuition · Biology 11A',        type: 'tuition',   amount: 5200,  date: 'Nov 15', status: 'credited' },
  { id: 'e4', source: 'Evening prep supervision',      type: 'duty',      amount: 3200,  date: 'Nov 10', status: 'credited' },
  { id: 'e5', source: 'Tuition · Biology 10B',         type: 'tuition',   amount: 4800,  date: 'Nov 8',  status: 'pending' },
  { id: 'e6', source: 'Saturday class · Form 4',       type: 'tuition',   amount: 6000,  date: 'Nov 5',  status: 'credited' },
  { id: 'e7', source: 'Trip allowance · Kisumu',       type: 'allowance', amount: 3500,  date: 'Oct 28', status: 'credited' },
];

const WITHDRAWALS = [
  { id: 'w1', method: 'M-Pesa',    amount: 15000, date: 'Nov 20', status: 'completed', ref: 'QK47XXXX' },
  { id: 'w2', method: 'Bank',      amount: 20000, date: 'Nov 5',  status: 'completed', ref: 'EQ12XXXX' },
];

const INQUIRIES = [
  { id: 'q1', subject: 'Missing tuition payment',  date: 'Nov 21', status: 'open',     ref: 'FIN-001' },
  { id: 'q2', subject: 'Trip allowance shortfall',  date: 'Nov 15', status: 'resolved', ref: 'FIN-002' },
];

const TABS = [
  { key: 'overview',    label: 'OVERVIEW' },
  { key: 'earnings',    label: 'EARNINGS' },
  { key: 'withdrawals', label: 'WITHDRAWALS' },
  { key: 'inquiries',   label: 'INQUIRIES' },
];

const SOURCE_COLOR = {
  tuition:   '#4caf7d',
  allowance: '#4d7cff',
  duty:      '#e0a93a',
};

const STATUS_COLOR = {
  credited:   '#4caf7d',
  pending:    '#e0a93a',
  completed:  '#4caf7d',
  open:       '#e0a93a',
  resolved:   '#4caf7d',
};

/* -------------------- helpers -------------------- */

function formatKes(n) {
  return `KSh ${Number(n).toLocaleString('en-KE')}`;
}

/* -------------------- components -------------------- */

function BalanceCard({ label, amount, tone, colors }) {
  const styles = makeStyles(colors);
  return (
    <View style={[styles.balanceCard, tone && { borderColor: tone }]}>
      <Text style={styles.balanceLabel}>{label}</Text>
      <Text style={[styles.balanceAmount, tone && { color: tone }]}>
        {formatKes(amount)}
      </Text>
    </View>
  );
}

function EarningRow({ item, colors }) {
  const styles = makeStyles(colors);
  const tint = SOURCE_COLOR[item.type] ?? colors.fgMuted;
  const statusTint = STATUS_COLOR[item.status] ?? colors.fgMuted;

  return (
    <View style={styles.row}>
      <View style={[styles.rowIcon, { borderColor: tint }]}>
        <Feather
          name={item.type === 'allowance' ? 'map-pin' : item.type === 'duty' ? 'clock' : 'book-open'}
          size={14}
          color={tint}
        />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowTitle} numberOfLines={1}>{item.source}</Text>
        <Text style={styles.rowMeta}>{item.date} · {item.type}</Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={styles.rowAmount}>{formatKes(item.amount)}</Text>
        <View style={[styles.statusPill, { borderColor: statusTint }]}>
          <Text style={[styles.statusPillText, { color: statusTint }]}>
            {item.status.toUpperCase()}
          </Text>
        </View>
      </View>
    </View>
  );
}

function WithdrawalRow({ item, colors }) {
  const styles = makeStyles(colors);
  return (
    <View style={styles.row}>
      <View style={styles.rowIcon}>
        <Feather name={item.method === 'M-Pesa' ? 'smartphone' : 'credit-card'} size={14} color={colors.fg} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowTitle}>{item.method}</Text>
        <Text style={styles.rowMeta}>{item.date} · Ref {item.ref}</Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={styles.rowAmount}>{formatKes(item.amount)}</Text>
        <Text style={[styles.rowStatus, { color: '#4caf7d' }]}>
          {item.status.toUpperCase()}
        </Text>
      </View>
    </View>
  );
}

function InquiryRow({ item, colors }) {
  const styles = makeStyles(colors);
  const tint = STATUS_COLOR[item.status] ?? colors.fgMuted;
  return (
    <View style={styles.row}>
      <View style={[styles.rowIcon, { borderColor: tint }]}>
        <Feather name="help-circle" size={14} color={tint} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowTitle}>{item.subject}</Text>
        <Text style={styles.rowMeta}>{item.date} · {item.ref}</Text>
      </View>
      <View style={[styles.statusPill, { borderColor: tint }]}>
        <Text style={[styles.statusPillText, { color: tint }]}>
          {item.status.toUpperCase()}
        </Text>
      </View>
    </View>
  );
}

/* -------------------- screen -------------------- */

export default function TeacherFinances({ navigation }) {
  const { colors } = useTheme();
  const styles = makeStyles(colors);

  const [tab, setTab] = useState('overview');

  const totals = useMemo(() => {
    const tuition = EARNINGS.filter((e) => e.type === 'tuition').reduce((a, b) => a + b.amount, 0);
    const allowance = EARNINGS.filter((e) => e.type === 'allowance').reduce((a, b) => a + b.amount, 0);
    const duty = EARNINGS.filter((e) => e.type === 'duty').reduce((a, b) => a + b.amount, 0);
    return { tuition, allowance, duty };
  }, []);

  const handleWithdraw = () => {
    Alert.alert(
      'Withdraw funds',
      `Available: ${formatKes(BALANCES.available)}\n\nChoose destination:`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'M-Pesa', onPress: () => Alert.alert('M-Pesa', 'Enter amount and phone number') },
        { text: 'Bank Transfer', onPress: () => Alert.alert('Bank', 'Enter amount and account') },
      ]
    );
  };

  const handleNewInquiry = () => {
    Alert.alert(
      'New financial inquiry',
      'Describe the issue (e.g. missing payment, wrong amount, delayed allowance). Your HoD and bursar will be notified.',
      [{ text: 'OK' }]
    );
  };

  return (
    <Layout>
      <View style={styles.page}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.goBack()} hitSlop={8}>
            <Ionicons name="chevron-back" size={22} color={colors.fg} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>MY FINANCES</Text>
          <TouchableOpacity onPress={handleNewInquiry} hitSlop={8}>
            <Feather name="plus" size={20} color={colors.accent} />
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ flexGrow: 0 }}
          contentContainerStyle={styles.tabsRow}
        >
          {TABS.map((t) => {
            const active = tab === t.key;
            return (
              <TouchableOpacity
                key={t.key}
                style={[styles.tab, active && styles.tabActive]}
                onPress={() => setTab(t.key)}
                activeOpacity={0.7}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>
                  {t.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {tab === 'overview' && (
            <>
              {/* Balance cards */}
              <Text style={styles.sectionTitle}>BALANCE</Text>
              <View style={styles.balanceRow}>
                <BalanceCard label="AVAILABLE" amount={BALANCES.available} tone={colors.accent} colors={colors} />
                <BalanceCard label="PENDING" amount={BALANCES.pending} colors={colors} />
              </View>

              {/* Withdraw button */}
              <TouchableOpacity style={styles.withdrawBtn} onPress={handleWithdraw} activeOpacity={0.7}>
                <Feather name="download" size={16} color={colors.buttonFg} />
                <Text style={styles.withdrawBtnText}>WITHDRAW TO M-PESA / BANK</Text>
              </TouchableOpacity>

              {/* Earnings breakdown */}
              <Text style={styles.sectionTitle}>THIS TERM'S EARNINGS</Text>
              <View style={styles.breakdownBlock}>
                <View style={styles.breakdownRow}>
                  <View style={[styles.breakdownDot, { backgroundColor: SOURCE_COLOR.tuition }]} />
                  <Text style={styles.breakdownLabel}>Tuition / Remedial</Text>
                  <Text style={styles.breakdownValue}>{formatKes(totals.tuition)}</Text>
                </View>
                <View style={styles.breakdownRow}>
                  <View style={[styles.breakdownDot, { backgroundColor: SOURCE_COLOR.allowance }]} />
                  <Text style={styles.breakdownLabel}>Trip Allowances</Text>
                  <Text style={styles.breakdownValue}>{formatKes(totals.allowance)}</Text>
                </View>
                <View style={styles.breakdownRow}>
                  <View style={[styles.breakdownDot, { backgroundColor: SOURCE_COLOR.duty }]} />
                  <Text style={styles.breakdownLabel}>Duty / Prep Supervision</Text>
                  <Text style={styles.breakdownValue}>{formatKes(totals.duty)}</Text>
                </View>
              </View>

              {/* Note on TSC salary */}
              <View style={styles.noteBlock}>
                <Ionicons name="information-circle-outline" size={14} color={colors.fgMuted} />
                <Text style={styles.noteText}>
                  TSC salary is paid directly to your bank account by the 20th of each month. This page tracks extra earnings (tuition, allowances, duty) managed by the school.
                </Text>
              </View>
            </>
          )}

          {tab === 'earnings' && (
            <>
              <Text style={styles.sectionTitle}>ALL EARNINGS</Text>
              <View style={styles.listBlock}>
                {EARNINGS.map((e) => (
                  <EarningRow key={e.id} item={e} colors={colors} />
                ))}
              </View>
            </>
          )}

          {tab === 'withdrawals' && (
            <>
              <Text style={styles.sectionTitle}>WITHDRAWAL HISTORY</Text>
              <View style={styles.listBlock}>
                {WITHDRAWALS.length === 0 ? (
                  <View style={styles.empty}><Text style={styles.emptyText}>No withdrawals yet</Text></View>
                ) : (
                  WITHDRAWALS.map((w) => <WithdrawalRow key={w.id} item={w} colors={colors} />)
                )}
              </View>
              <TouchableOpacity style={styles.withdrawBtn} onPress={handleWithdraw} activeOpacity={0.7}>
                <Feather name="download" size={16} color={colors.buttonFg} />
                <Text style={styles.withdrawBtnText}>NEW WITHDRAWAL</Text>
              </TouchableOpacity>
            </>
          )}

          {tab === 'inquiries' && (
            <>
              <Text style={styles.sectionTitle}>MY INQUIRIES</Text>
              <View style={styles.listBlock}>
                {INQUIRIES.map((q) => (
                  <InquiryRow key={q.id} item={q} colors={colors} />
                ))}
              </View>
              <TouchableOpacity style={styles.inquiryBtn} onPress={handleNewInquiry} activeOpacity={0.7}>
                <Feather name="message-circle" size={16} color={colors.accent} />
                <Text style={styles.inquiryBtnText}>NEW INQUIRY</Text>
              </TouchableOpacity>
            </>
          )}
        </ScrollView>
      </View>
    </Layout>
  );
}