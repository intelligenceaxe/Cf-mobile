import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { ApiError, CfAccount, CfUser } from '../../src/api/cloudflare';
import {
  ErrorView,
  LoadingView,
  PrimaryButton,
} from '../../src/components/ui';
import { useAuth } from '../../src/store/auth';
import { colors, radius, spacing } from '../../src/theme';

export default function AccountScreen() {
  const { client, signOut, tokenKind } = useAuth();
  const [user, setUser] = useState<CfUser | null>(null);
  const [accounts, setAccounts] = useState<CfAccount[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [tokenStatus, setTokenStatus] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const load = useCallback(async () => {
    if (!client) return;
    setError(null);
    try {
      const [u, a] = await Promise.all([
        client.getUser().catch(() => null),
        client.listAccounts().catch(() => [] as CfAccount[]),
      ]);
      setUser(u);
      setAccounts(a);
      if (!u && a.length === 0 && tokenKind === 'user') {
        setError('Could not load account details with this token.');
      }
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Could not load account.');
    } finally {
      setLoaded(true);
    }
  }, [client, tokenKind]);

  useEffect(() => {
    load();
  }, [load]);

  const reverify = useCallback(async () => {
    if (!client) return;
    setVerifying(true);
    try {
      const result = await client.verifyToken();
      setTokenStatus(`Active (verified just now)`);
      if (result.status !== 'active') {
        setTokenStatus(`Status: ${result.status}`);
      }
    } catch (e) {
      setTokenStatus(
        e instanceof ApiError ? `Check failed: ${e.message}` : 'Check failed.',
      );
    } finally {
      setVerifying(false);
    }
  }, [client]);

  const confirmSignOut = () => {
    Alert.alert(
      'Sign out',
      'This removes the API token from this device. You can sign in again any time.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign out', style: 'destructive', onPress: () => signOut() },
      ],
    );
  };

  if (!loaded && !error) {
    return <LoadingView label="Loading your account…" />;
  }
  if (error && user === null && accounts.length === 0) {
    return <ErrorView message={error} onRetry={load} />;
  }

  const displayName = [user?.first_name, user?.last_name]
    .filter(Boolean)
    .join(' ');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Signed in</Text>
        {user?.email ? <Text style={styles.big}>{user.email}</Text> : null}
        {displayName ? <Text style={styles.meta}>{displayName}</Text> : null}
        {user?.id ? <Text style={styles.meta}>User ID: {user.id}</Text> : null}
        {!user && tokenKind === 'account' ? (
          <Text style={styles.meta}>
            This is an account-scoped token, so there is no user profile
            attached to it. The accounts below are what this token can reach.
          </Text>
        ) : null}
        {!user && tokenKind === 'user' ? (
          <Text style={styles.meta}>
            This token does not include user profile access, so no email is
            shown. Account access below still works.
          </Text>
        ) : null}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Accounts ({accounts.length})</Text>
        {accounts.length === 0 ? (
          <Text style={styles.meta}>No accounts visible to this token.</Text>
        ) : (
          accounts.map((a) => (
            <View key={a.id} style={styles.accountRow}>
              <Text style={styles.accountName}>{a.name}</Text>
              <Text style={styles.meta}>
                {a.type ? `${a.type} · ` : ''}
                {a.id}
              </Text>
            </View>
          ))
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>API token</Text>
        <Text style={styles.meta}>
          {tokenStatus ?? 'Stored on this device, in the Keychain or Keystore.'}
        </Text>
        <PrimaryButton
          title="Re-verify token"
          onPress={reverify}
          loading={verifying}
          style={styles.verifyBtn}
        />
      </View>

      <PrimaryButton title="Sign out" onPress={confirmSignOut} danger />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, gap: spacing.md },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
  cardTitle: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: spacing.sm,
  },
  big: { color: colors.text, fontSize: 18, fontWeight: '600' },
  meta: { color: colors.muted, fontSize: 13, marginTop: spacing.xs, lineHeight: 19 },
  accountRow: {
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  accountName: { color: colors.text, fontSize: 15, fontWeight: '600' },
  verifyBtn: { marginTop: spacing.md },
});
