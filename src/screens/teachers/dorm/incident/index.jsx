// src/pages/teachers/dorm/incidents/index.jsx
import React, { useMemo, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput, Alert,
} from 'react-native';
import { makeStyles } from './css.js';
import { useTheme } from '../../../../theme/themeContext.jsx';
import Layout from '../../../../layout.jsx';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';

/* -------------------- data -------------------- */

const BASE_DORM = { id: 'kilimanjaro', name: 'Kilimanjaro House' };

const SEVERITY = {
  low:    { label: 'LOW',    color: '#4caf7d' },
  medium: { label: 'MEDIUM', color: '#e0a93a' },
  high:   { label: 'HIGH',   color: '#e25b5b' },
};

const TYPES = [
  { key: 'bullying',  label: 'Bullying' },
  { key: 'theft',     label: 'Theft' },
  { key: 'illness',   label: 'Illness' },
  { key: 'curfew',    label: 'Curfew violation' },
  { key: 'damage',    label: 'Property damage' },
  { key: 'other',     label: 'Other' },
];

const INCIDENTS = [
  {
    id: 'i1', type: 'theft', severity: 'high',
    title: 'Missing phone reported',
    reporter: 'Brian Otieno', time: 'Nov 22 · 8:14 PM',
    status: 'open', updatedAt: '1h ago',
  },
  {
    id: 'i2', type: 'illness', severity: 'medium',
    title: 'Student sent to sick bay',
    reporter: 'You', time: 'Nov 21 · 3:30 AM',
    status: 'resolved', updatedAt: '2d ago',
  },
  {
    id: 'i3', type: 'curfew', severity: 'low',
    title: 'Late return from evening study',
    reporter: 'You', time: 'Nov 19 · 9:52 PM',
    status: 'resolved', updatedAt: '4d ago',
  },
];

const STATUS_TINT = { open: '#e0a93a', resolved: '#4caf7d' };

/* -------------------- components -------------------- */

function IncidentCard({ incident, onPress, colors }) {
  const styles = makeStyles(colors);
  const sev = SEVERITY[incident.severity] ?? SEVERITY.low;
  const statusTint = STATUS_TINT[incident.status] ?? colors.fgMuted;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.cardHead}>
        <View style={[styles.severityPill, { borderColor: sev.color }]}>
          <Text style={[styles.severityPillText, { color: sev.color }]}>{sev.label}</Text>
        </View>
        <View style={[styles.statusPill, { borderColor: statusTint }]}>
          <Text style={[styles.statusPillText, { color: statusTint }]}>
            {incident.status.toUpperCase()}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={14} color={colors.fgMuted} style={{ marginLeft: 'auto' }} />
      </View>

      <Text style={styles.title} numberOfLines={2}>{incident.title}</Text>
      <Text style={styles.type}>{incident.type.replace('-', ' ').toUpperCase()}</Text>
      <Text style={styles.meta}>
        {incident.reporter} · {incident.time} · updated {incident.updatedAt}
      </Text>
    </TouchableOpacity>
  );
}

/* -------------------- screen -------------------- */

export default function TeacherDormIncidents({ route, navigation }) {
  const { colors } = useTheme();
  const styles = makeStyles(colors);

  const dorm = useMemo(() => ({ ...BASE_DORM, ...(route?.params ?? {}) }), [route?.params]);

  const [tab, setTab] = useState('list'); // 'list' | 'new'
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'open' | 'resolved'

  // New incident form
  const [type, setType] = useState('bullying');
  const [severity, setSeverity] = useState('medium');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const filtered = useMemo(() => {
    let list = INCIDENTS;
    if (filter !== 'all') list = list.filter((i) => i.status === filter);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((i) =>
        i.title.toLowerCase().includes(q) ||
        i.reporter.toLowerCase().includes(q) ||
        i.type.toLowerCase().includes(q)
      );
    }
    return list;
  }, [filter, query]);

  const counts = useMemo(() => ({
    open: INCIDENTS.filter((i) => i.status === 'open').length,
    resolved: INCIDENTS.filter((i) => i.status === 'resolved').length,
    high: INCIDENTS.filter((i) => i.severity === 'high').length,
  }), []);

  const isValid = title.trim().length > 0 && description.trim().length > 0;

  const submitNew = () => {
    if (!isValid) return;
    Alert.alert(
      'Incident logged',
      `${title}\nSeverity: ${severity.toUpperCase()}\nType: ${type}`,
      [{ text: 'OK', onPress: () => { setTab('list'); setTitle(''); setDescription(''); } }],
    );
  };

  return (
    <Layout>
      <View style={styles.page}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.goBack()} hitSlop={8}>
            <Ionicons name="chevron-back" size={22} color={colors.fg} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>INCIDENTS</Text>
          <TouchableOpacity onPress={() => setTab(tab === 'new' ? 'list' : 'new')} hitSlop={8}>
            <Ionicons name={tab === 'new' ? 'close' : 'add'} size={22} color={colors.accent} />
          </TouchableOpacity>
        </View>

        {/* Dorm banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerLabel}>// {dorm.name.toUpperCase()}</Text>
          <Text style={styles.bannerMeta}>
            {counts.open} open · {counts.resolved} resolved · {counts.high} high severity
          </Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {tab === 'list' ? (
            <>
              {/* Filters */}
              <View style={styles.filterRow}>
                {[
                  { key: 'all',      label: 'ALL' },
                  { key: 'open',     label: 'OPEN' },
                  { key: 'resolved', label: 'RESOLVED' },
                ].map((f) => {
                  const active = filter === f.key;
                  return (
                    <TouchableOpacity
                      key={f.key}
                      style={[styles.filterChip, active && styles.filterChipActive]}
                      onPress={() => setFilter(f.key)}
                      activeOpacity={0.7}
                    >
                      <Text style={[styles.filterChipText, active && styles.filterChipTextActive]}>
                        {f.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Search */}
              <View style={styles.searchRow}>
                <Ionicons name="search" size={14} color={colors.fgMuted} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search incidents…"
                  placeholderTextColor={colors.placeholder}
                  value={query}
                  onChangeText={setQuery}
                />
                {query.length > 0 && (
                  <TouchableOpacity onPress={() => setQuery('')} hitSlop={6}>
                    <Ionicons name="close-circle" size={14} color={colors.fgMuted} />
                  </TouchableOpacity>
                )}
              </View>

              {/* List */}
              {filtered.length === 0 ? (
                <View style={styles.empty}>
                  <Feather name="shield" size={28} color={colors.fgFaint} />
                  <Text style={styles.emptyText}>No incidents match</Text>
                </View>
              ) : (
                filtered.map((i) => (
                  <IncidentCard
                    key={i.id}
                    incident={i}
                    onPress={() => Alert.alert(i.title, i.description ?? 'View details')}
                    colors={colors}
                  />
                ))
              )}
            </>
          ) : (
            <>
              {/* New incident form */}
              <Text style={styles.sectionLabel}>TYPE</Text>
              <View style={styles.chipWrap}>
                {TYPES.map((t) => {
                  const active = type === t.key;
                  return (
                    <TouchableOpacity
                      key={t.key}
                      style={[styles.chip, active && styles.chipActive]}
                      onPress={() => setType(t.key)}
                      activeOpacity={0.7}
                    >
                      <Text style={[styles.chipText, active && styles.chipTextActive]}>
                        {t.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.sectionLabel}>SEVERITY</Text>
              <View style={styles.chipWrap}>
                {Object.entries(SEVERITY).map(([k, v]) => {
                  const active = severity === k;
                  return (
                    <TouchableOpacity
                      key={k}
                      style={[styles.chip, active && { borderColor: v.color, backgroundColor: `${v.color}18` }]}
                      onPress={() => setSeverity(k)}
                      activeOpacity={0.7}
                    >
                      <Text style={[styles.chipText, active && { color: v.color, fontWeight: '900' }]}>
                        {v.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.sectionLabel}>TITLE</Text>
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Short summary of what happened"
                placeholderTextColor={colors.placeholder}
              />

              <Text style={styles.sectionLabel}>DESCRIPTION</Text>
              <TextInput
                style={[styles.input, styles.inputMultiline]}
                value={description}
                onChangeText={setDescription}
                placeholder="Who, what, when, where — as much detail as possible"
                placeholderTextColor={colors.placeholder}
                multiline
                textAlignVertical="top"
              />

              <TouchableOpacity
                style={[styles.saveBtn, !isValid && { opacity: 0.4 }]}
                onPress={submitNew}
                disabled={!isValid}
                activeOpacity={0.7}
              >
                <Text style={styles.saveBtnText}>LOG INCIDENT</Text>
              </TouchableOpacity>
            </>
          )}
        </ScrollView>
      </View>
    </Layout>
  );
}