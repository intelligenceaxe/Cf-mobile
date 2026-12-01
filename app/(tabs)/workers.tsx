import React, { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { ApiError, CfAccount, WorkerScript } from '../../src/api/cloudflare';
import { Badge, EmptyView, ErrorView, LoadingView } from '../../src/components/ui';
import { useAuth } from '../../src/store/auth';
import { colors, radius, spacing } from '../../src/theme';
import { formatDate } from '../../src/utils/format';

export default function WorkersScreen() {
  const { client } = useAuth();
  const [accounts, setAccounts] = useState<CfAccount[] | null>(null);
  const [accountId, setAccountId] = useState<string | null>(null);
  const [scripts, setScripts] = useState<WorkerScript[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadAccounts = useCallback(async () => {
    if (!client) return;
    setError(null);
    try {
      const result = await client.listAccounts();
      setAccounts(result);
      setAccountId((prev) => prev ?? result[0]?.id ?? null);
      if (result.length === 0) setScripts([]);
    } catch (e) {
      setError(
        e instanceof ApiError ? e.message : 'Could not load your accounts.',
      );
    }
  }, [client]);

  const loadScripts = useCallback(async () => {
    if (!client || !accountId) return;
    try {
      const result = await client.listWorkerScripts(accountId);
      setScripts(result);
    } catch (e) {
      setScripts([]);
      setError(
        e instanceof ApiError ? e.message : 'Could not load Workers scripts.',
      );
    }
  }, [client, accountId]);

  useEffect(() => {
    loadAccounts();
  }, [loadAccounts]);

  useEffect(() => {
    if (accountId) {
      setScripts(null);
      loadScripts();
    }
  }, [accountId, loadScripts]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadScripts();
    setRefreshing(false);
  }, [loadScripts]);

  if (accounts === null && !error) {
    return <LoadingView label="Loading your accounts…" />;
  }
  if (error && accounts === null) {
    return <ErrorView message={error} onRetry={loadAccounts} />;
  }
  if (accounts !== null && accounts.length === 0) {
    return (
      <EmptyView
        title="No accounts"
        message="This token cannot see any Cloudflare accounts, so there are no Workers to show."
      />
    );
  }

  return (
    <View style={styles.container}>
      {accounts && accounts.length > 1 ? (
        <View style={styles.accountRow}>
          {accounts.map((a) => {
            const selected = a.id === accountId;
            return (
              <Pressable
                key={a.id}
                onPress={() => setAccountId(a.id)}
                style={[styles.accountChip, selected && styles.accountChipSelected]}
              >
                <Text
                  style={[
                    styles.accountChipText,
                    selected && styles.accountChipTextSelected,
                  ]}
                >
                  {a.name}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}

      {scripts === null ? (
        <LoadingView label="Loading Workers…" />
      ) : scripts.length === 0 ? (
        <EmptyView
          title="No Workers scripts"
          message="This account has no Workers yet. Deploy one with Wrangler and it will appear here."
        />
      ) : (
        <FlatList
          data={scripts}
          keyExtractor={(s) => s.id}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.accent}
            />
          }
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View style={styles.rowMain}>
                <Text style={styles.scriptName}>{item.id}</Text>
                <Text style={styles.scriptMeta}>
                  Updated {formatDate(item.modified_on)}
                </Text>
              </View>
              {item.usage_model ? (
                <Badge label={item.usage_model} />
              ) : null}
            </View>
          )}
        />
      )}
      {error && scripts !== null ? (
        <Text style={styles.inlineError}>{error}</Text>
      ) : null}
      <Text style={styles.footerNote}>
        Viewing only in this version. Editing and deploying Workers ships in
        v1.1.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  accountRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    padding: spacing.lg,
    paddingBottom: 0,
  },
  accountChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardAlt,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  accountChipSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
  },
  accountChipText: { color: colors.muted, fontSize: 14, fontWeight: '500' },
  accountChipTextSelected: { color: colors.accent },
  list: { padding: spacing.lg, gap: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    minHeight: 64,
  },
  rowMain: { flex: 1, minWidth: 0 },
  scriptName: { color: colors.text, fontSize: 16, fontWeight: '600' },
  scriptMeta: { color: colors.muted, fontSize: 13, marginTop: 2 },
  inlineError: {
    color: colors.danger,
    fontSize: 13,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  footerNote: {
    color: colors.faint,
    fontSize: 13,
    lineHeight: 18,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
});
