import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { ApiError, Zone } from '../../src/api/cloudflare';
import { Badge, EmptyView, ErrorView, LoadingView } from '../../src/components/ui';
import { useAuth } from '../../src/store/auth';
import { colors, radius, spacing } from '../../src/theme';

export default function ZonesScreen() {
  const { client } = useAuth();
  const router = useRouter();
  const [zones, setZones] = useState<Zone[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState('');

  const load = useCallback(async () => {
    if (!client) return;
    setError(null);
    try {
      const result = await client.listZones();
      setZones(result);
    } catch (e) {
      setError(
        e instanceof ApiError ? e.message : 'Could not load your zones.',
      );
    }
  }, [client]);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const filtered = useMemo(() => {
    if (!zones) return [];
    const q = query.trim().toLowerCase();
    if (!q) return zones;
    return zones.filter((z) => z.name.toLowerCase().includes(q));
  }, [zones, query]);

  if (zones === null && !error) {
    return <LoadingView label="Loading your zones…" />;
  }
  if (error && zones === null) {
    return <ErrorView message={error} onRetry={load} />;
  }
  if (zones !== null && zones.length === 0) {
    return (
      <EmptyView
        title="No zones yet"
        message="This account has no domains on Cloudflare. Add a site in the dashboard and it will show up here."
      />
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search domains"
        placeholderTextColor={colors.faint}
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.search}
      />
      {error ? <Text style={styles.inlineError}>{error}</Text> : null}
      <FlatList
        data={filtered}
        keyExtractor={(z) => z.id}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.accent}
          />
        }
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyView
            title="No matches"
            message={`Nothing matches "${query.trim()}".`}
          />
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push({ pathname: '/zone/[id]', params: { id: item.id } })
            }
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
          >
            <View style={styles.rowMain}>
              <Text style={styles.zoneName}>{item.name}</Text>
              <Text style={styles.zoneMeta}>
                {item.plan?.name ?? 'Plan unknown'}
                {item.type ? ` · ${item.type}` : ''}
              </Text>
            </View>
            <View style={styles.badges}>
              {item.paused ? <Badge label="Paused" tone="warn" /> : null}
              <Badge
                label={item.status}
                tone={item.status === 'active' ? 'ok' : 'muted'}
              />
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  search: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    color: colors.text,
    fontSize: 16,
    margin: spacing.lg,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  inlineError: {
    color: colors.danger,
    fontSize: 13,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  list: { padding: spacing.lg, paddingTop: spacing.sm, gap: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    minHeight: 68,
  },
  rowPressed: { backgroundColor: colors.cardAlt },
  rowMain: { flex: 1, minWidth: 0 },
  zoneName: { color: colors.text, fontSize: 17, fontWeight: '600' },
  zoneMeta: { color: colors.muted, fontSize: 13, marginTop: 2 },
  badges: { flexDirection: 'row', gap: spacing.xs, marginLeft: spacing.sm },
});
