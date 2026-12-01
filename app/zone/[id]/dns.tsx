import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { ApiError, DnsRecord } from '../../../src/api/cloudflare';
import {
  EmptyView,
  ErrorView,
  LoadingView,
  PrimaryButton,
} from '../../../src/components/ui';
import { useAuth } from '../../../src/store/auth';
import { colors, radius, spacing } from '../../../src/theme';

function ttlLabel(ttl: number): string {
  if (ttl === 1) return 'Auto';
  if (ttl % 3600 === 0) return `${ttl / 3600}h`;
  if (ttl % 60 === 0) return `${ttl / 60}m`;
  return `${ttl}s`;
}

export default function DnsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { client } = useAuth();
  const router = useRouter();
  const [records, setRecords] = useState<DnsRecord[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    if (!client || !id) return;
    setError(null);
    try {
      const result = await client.listDnsRecords(id);
      setRecords(result);
    } catch (e) {
      setError(
        e instanceof ApiError ? e.message : 'Could not load DNS records.',
      );
    }
  }, [client, id]);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const openEditor = useCallback(
    (recordId?: string) => {
      router.push({
        pathname: '/zone/[id]/dns-edit',
        params: recordId ? { id, recordId } : { id },
      });
    },
    [router, id],
  );

  if (records === null && !error) {
    return <LoadingView label="Loading DNS records…" />;
  }
  if (error && records === null) {
    return <ErrorView message={error} onRetry={load} />;
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'DNS records' }} />
      <PrimaryButton
        title="Add record"
        onPress={() => openEditor()}
        style={styles.addBtn}
      />
      {error ? <Text style={styles.inlineError}>{error}</Text> : null}
      {records !== null && records.length === 0 ? (
        <EmptyView
          title="No DNS records"
          message="This zone has no DNS records yet. Add one to point the domain somewhere."
        />
      ) : (
        <FlatList
          data={records ?? []}
          keyExtractor={(r) => r.id}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.accent}
            />
          }
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => openEditor(item.id)}
              style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
            >
              <View style={styles.typeBadge}>
                <Text style={styles.typeText}>{item.type}</Text>
              </View>
              <View style={styles.rowMain}>
                <Text style={styles.name} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.content} numberOfLines={2}>
                  {item.content}
                </Text>
                <Text style={styles.meta}>
                  {item.proxied ? (
                    <Text style={styles.proxied}>☁ Proxied</Text>
                  ) : (
                    <Text>DNS only</Text>
                  )}
                  {' · TTL '}
                  {ttlLabel(item.ttl)}
                  {item.priority !== undefined ? ` · Priority ${item.priority}` : ''}
                </Text>
              </View>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  addBtn: { margin: spacing.lg, marginBottom: spacing.sm },
  inlineError: {
    color: colors.danger,
    fontSize: 13,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  list: { padding: spacing.lg, paddingTop: spacing.sm, gap: spacing.sm },
  row: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  rowPressed: { backgroundColor: colors.cardAlt },
  typeBadge: {
    backgroundColor: colors.accentSoft,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    minWidth: 52,
    alignItems: 'center',
  },
  typeText: { color: colors.accent, fontSize: 12, fontWeight: '700' },
  rowMain: { flex: 1, minWidth: 0 },
  name: { color: colors.text, fontSize: 15, fontWeight: '600' },
  content: {
    color: colors.muted,
    fontSize: 13,
    fontFamily: 'monospace',
    marginTop: 2,
  },
  meta: { color: colors.faint, fontSize: 12, marginTop: 4 },
  proxied: { color: colors.accent },
});
