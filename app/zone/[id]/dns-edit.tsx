import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';

import { ApiError, DnsRecordInput } from '../../../src/api/cloudflare';
import {
  ErrorView,
  LoadingView,
  PrimaryButton,
  SegmentedControl,
} from '../../../src/components/ui';
import { useAuth } from '../../../src/store/auth';
import { colors, radius, spacing } from '../../../src/theme';

const RECORD_TYPES = ['A', 'AAAA', 'CNAME', 'TXT', 'MX', 'NS', 'SRV', 'CAA'];
const PROXIABLE = ['A', 'AAAA', 'CNAME'];
const PRIORITY_TYPES = ['MX', 'SRV'];

export default function DnsEditScreen() {
  const { id, recordId } = useLocalSearchParams<{
    id: string;
    recordId?: string;
  }>();
  const { client } = useAuth();
  const router = useRouter();
  const editing = Boolean(recordId);

  const [loading, setLoading] = useState(editing);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [type, setType] = useState('A');
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [ttl, setTtl] = useState('1');
  const [proxied, setProxied] = useState(true);
  const [priority, setPriority] = useState('10');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const loadRecord = useCallback(async () => {
    if (!client || !id || !recordId) return;
    setLoadError(null);
    try {
      const r = await client.getDnsRecord(id, recordId);
      setType(r.type);
      setName(r.name);
      setContent(r.content);
      setTtl(String(r.ttl));
      setProxied(r.proxied);
      if (r.priority !== undefined) setPriority(String(r.priority));
    } catch (e) {
      setLoadError(
        e instanceof ApiError ? e.message : 'Could not load this record.',
      );
    } finally {
      setLoading(false);
    }
  }, [client, id, recordId]);

  useEffect(() => {
    if (editing) loadRecord();
  }, [editing, loadRecord]);

  const save = useCallback(async () => {
    if (!client || !id) return;
    const ttlNum = Number.parseInt(ttl, 10);
    if (!name.trim() || !content.trim()) {
      setFormError('Name and content are both required.');
      return;
    }
    if (Number.isNaN(ttlNum) || ttlNum < 1) {
      setFormError('TTL must be 1 (automatic) or a number of seconds.');
      return;
    }
    const input: DnsRecordInput = {
      type,
      name: name.trim(),
      content: content.trim(),
      ttl: ttlNum,
      proxied: PROXIABLE.includes(type) ? proxied : false,
    };
    if (PRIORITY_TYPES.includes(type)) {
      const p = Number.parseInt(priority, 10);
      if (!Number.isNaN(p)) input.priority = p;
    }
    setFormError(null);
    setSaving(true);
    try {
      if (editing && recordId) {
        await client.updateDnsRecord(id, recordId, input);
      } else {
        await client.createDnsRecord(id, input);
      }
      router.back();
    } catch (e) {
      setFormError(
        e instanceof ApiError ? e.message : 'Could not save this record.',
      );
    } finally {
      setSaving(false);
    }
  }, [client, id, recordId, editing, type, name, content, ttl, proxied, priority, router]);

  const confirmDelete = useCallback(() => {
    Alert.alert('Delete record', 'Delete this DNS record? This takes effect immediately.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          if (!client || !id || !recordId) return;
          setDeleting(true);
          setFormError(null);
          try {
            await client.deleteDnsRecord(id, recordId);
            router.back();
          } catch (e) {
            setFormError(
              e instanceof ApiError ? e.message : 'Could not delete this record.',
            );
          } finally {
            setDeleting(false);
          }
        },
      },
    ]);
  }, [client, id, recordId, router]);

  if (loading) {
    return <LoadingView label="Loading record…" />;
  }
  if (loadError) {
    return <ErrorView message={loadError} onRetry={loadRecord} />;
  }

  const showProxied = PROXIABLE.includes(type);
  const showPriority = PRIORITY_TYPES.includes(type);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: editing ? 'Edit record' : 'Add record' }} />

      <Text style={styles.label}>Type</Text>
      <SegmentedControl
        options={RECORD_TYPES.map((t) => ({ value: t, label: t }))}
        value={type}
        onChange={setType}
      />

      <Text style={styles.label}>Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="e.g. www or @ for the root"
        placeholderTextColor={colors.faint}
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.input}
      />

      <Text style={styles.label}>Content</Text>
      <TextInput
        value={content}
        onChangeText={setContent}
        placeholder={
          type === 'A'
            ? 'e.g. 192.0.2.1'
            : type === 'CNAME'
              ? 'e.g. target.example.com'
              : 'Record value'
        }
        placeholderTextColor={colors.faint}
        autoCapitalize="none"
        autoCorrect={false}
        multiline={type === 'TXT'}
        style={styles.input}
      />

      {showPriority ? (
        <>
          <Text style={styles.label}>Priority</Text>
          <TextInput
            value={priority}
            onChangeText={setPriority}
            keyboardType="number-pad"
            style={styles.input}
          />
        </>
      ) : null}

      <Text style={styles.label}>TTL (seconds, 1 = automatic)</Text>
      <TextInput
        value={ttl}
        onChangeText={setTtl}
        keyboardType="number-pad"
        style={styles.input}
      />

      {showProxied ? (
        <View style={styles.switchRow}>
          <View style={styles.switchText}>
            <Text style={styles.switchLabel}>Proxy through Cloudflare</Text>
            <Text style={styles.switchHint}>
              Orange cloud: traffic is proxied and protected. Off means DNS
              only.
            </Text>
          </View>
          <Switch
            value={proxied}
            onValueChange={setProxied}
            trackColor={{ true: colors.accent, false: colors.border }}
          />
        </View>
      ) : null}

      {formError ? <Text style={styles.error}>{formError}</Text> : null}

      <PrimaryButton
        title={editing ? 'Save changes' : 'Add record'}
        onPress={save}
        loading={saving}
        style={styles.saveBtn}
      />
      {editing ? (
        <PrimaryButton
          title="Delete record"
          onPress={confirmDelete}
          loading={deleting}
          danger
          style={styles.deleteBtn}
        />
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, gap: spacing.sm, paddingBottom: spacing.xl },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  input: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    color: colors.text,
    fontSize: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.lg,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  switchText: { flex: 1 },
  switchLabel: { color: colors.text, fontSize: 15, fontWeight: '600' },
  switchHint: { color: colors.muted, fontSize: 13, marginTop: 2, lineHeight: 18 },
  error: { color: colors.danger, fontSize: 14, marginTop: spacing.md },
  saveBtn: { marginTop: spacing.xl },
  deleteBtn: { marginTop: spacing.md },
});
