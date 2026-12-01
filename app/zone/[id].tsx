import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  AnalyticsDay,
  ApiError,
  Zone,
  ZoneSetting,
  ZoneSettingKey,
} from '../../src/api/cloudflare';
import {
  BarChart,
  ErrorView,
  LoadingView,
  PrimaryButton,
  SegmentedControl,
  StatCard,
} from '../../src/components/ui';
import { useAuth } from '../../src/store/auth';
import { colors, radius, spacing } from '../../src/theme';
import { formatBytes, formatCompact, formatNumber } from '../../src/utils/format';

const SSL_OPTIONS = [
  { value: 'off', label: 'Off' },
  { value: 'flexible', label: 'Flexible' },
  { value: 'full', label: 'Full' },
  { value: 'strict', label: 'Full (Strict)' },
];

const SECURITY_OPTIONS = [
  { value: 'essentially_off', label: 'Essentially off' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'under_attack', label: "I'm under attack" },
];

const CACHE_OPTIONS = [
  { value: 'simplified', label: 'Simplified' },
  { value: 'basic', label: 'Basic' },
  { value: 'aggressive', label: 'Aggressive' },
];

export default function ZoneOverviewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { client } = useAuth();
  const router = useRouter();

  const [zone, setZone] = useState<Zone | null>(null);
  const [settings, setSettings] = useState<Record<string, unknown> | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsDay[] | null>(null);
  const [analyticsError, setAnalyticsError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [pendingKey, setPendingKey] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [purging, setPurging] = useState(false);
  const [purgeDone, setPurgeDone] = useState(false);
  const [purgeUrls, setPurgeUrls] = useState('');
  const [purgingUrls, setPurgingUrls] = useState(false);

  const load = useCallback(async () => {
    if (!client || !id) return;
    setError(null);
    try {
      const [z, s] = await Promise.all([
        client.getZone(id),
        client.getZoneSettings(id),
      ]);
      setZone(z);
      const map: Record<string, unknown> = {};
      for (const setting of s as ZoneSetting[]) {
        map[setting.id] = setting.value;
      }
      setSettings(map);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Could not load this zone.');
    }
    try {
      const days = await client.getZoneAnalytics(id, 7);
      setAnalytics(days);
      setAnalyticsError(null);
    } catch (e) {
      setAnalytics([]);
      setAnalyticsError(
        e instanceof ApiError ? e.message : 'Analytics unavailable.',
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

  const updateSetting = useCallback(
    async (key: ZoneSettingKey, value: string) => {
      if (!client || !id) return;
      setPendingKey(key);
      setActionError(null);
      try {
        const updated = await client.updateZoneSetting(id, key, value);
        setSettings((prev) => ({ ...(prev ?? {}), [key]: updated.value }));
      } catch (e) {
        setActionError(
          e instanceof ApiError ? e.message : `Could not update ${key}.`,
        );
      } finally {
        setPendingKey(null);
      }
    },
    [client, id],
  );

  const confirmPurge = useCallback(() => {
    Alert.alert(
      'Purge cache',
      'Purge everything in this zone\u2019s cache? Visitors will briefly get slower responses while the cache refills.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Purge everything',
          style: 'destructive',
          onPress: async () => {
            if (!client || !id) return;
            setPurging(true);
            setActionError(null);
            setPurgeDone(false);
            try {
              await client.purgeCache(id);
              setPurgeDone(true);
            } catch (e) {
              setActionError(
                e instanceof ApiError ? e.message : 'Cache purge failed.',
              );
            } finally {
              setPurging(false);
            }
          },
        },
      ],
    );
  }, [client, id]);

  const purgeByUrls = useCallback(async () => {
    if (!client || !id) return;
    const urls = purgeUrls
      .split('\n')
      .map((u) => u.trim())
      .filter((u) => u.length > 0);
    if (urls.length === 0) {
      setActionError('Paste at least one full URL to purge.');
      return;
    }
    setPurgingUrls(true);
    setActionError(null);
    setPurgeDone(false);
    try {
      await client.purgeCache(id, urls);
      setPurgeUrls('');
      setPurgeDone(true);
    } catch (e) {
      setActionError(
        e instanceof ApiError ? e.message : 'URL purge failed.',
      );
    } finally {
      setPurgingUrls(false);
    }
  }, [client, id, purgeUrls]);

  const totals = useMemo(() => {
    const days = analytics ?? [];
    const bytes = days.reduce((n, d) => n + d.bytes, 0);
    const cachedBytes = days.reduce((n, d) => n + d.cachedBytes, 0);
    return {
      requests: days.reduce((n, d) => n + d.requests, 0),
      bytes,
      threats: days.reduce((n, d) => n + d.threats, 0),
      uniques: days.reduce((n, d) => n + d.uniques, 0),
      cachedPct: bytes > 0 ? Math.round((cachedBytes / bytes) * 100) : 0,
    };
  }, [analytics]);

  if (zone === null && !error) {
    return <LoadingView label="Loading zone…" />;
  }
  if (error && zone === null) {
    return <ErrorView message={error} onRetry={load} />;
  }
  if (!zone) return null;

  const busy = pendingKey !== null;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={colors.accent}
        />
      }
    >
      <Stack.Screen options={{ title: zone.name }} />

      <Text style={styles.zoneName}>{zone.name}</Text>
      <Text style={styles.zoneMeta}>
        {zone.plan?.name ?? 'Plan unknown'} · {zone.status}
        {zone.paused ? ' · paused' : ''}
      </Text>

      <Text style={styles.sectionTitle}>Last 7 days</Text>
      {analytics === null ? (
        <LoadingView label="Loading traffic…" />
      ) : analyticsError ? (
        <View style={styles.card}>
          <Text style={styles.cardNote}>
            Traffic stats unavailable: {analyticsError}
          </Text>
        </View>
      ) : analytics.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.cardNote}>
            No traffic recorded for this zone in the last 7 days.
          </Text>
        </View>
      ) : (
        <>
          <View style={styles.statRow}>
            <StatCard label="Requests" value={formatCompact(totals.requests)} />
            <StatCard label="Bandwidth" value={formatBytes(totals.bytes)} />
          </View>
          <View style={styles.statRow}>
            <StatCard label="Threats blocked" value={formatNumber(totals.threats)} />
            <StatCard label="Unique visitors" value={formatCompact(totals.uniques)} />
          </View>
          <View style={styles.statRow}>
            <StatCard
              label="Bandwidth served from cache"
              value={`${totals.cachedPct}%`}
            />
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Requests per day</Text>
            <BarChart
              data={analytics.map((d) => ({ date: d.date, value: d.requests }))}
            />
          </View>
        </>
      )}

      <Text style={styles.sectionTitle}>Quick settings</Text>
      {actionError ? <Text style={styles.actionError}>{actionError}</Text> : null}
      <View style={styles.card}>
        <View style={styles.switchRow}>
          <View style={styles.switchText}>
            <Text style={styles.settingName}>Development Mode</Text>
            <Text style={styles.settingHint}>
              Bypass the cache while you work on the site. Turns itself off
              after 3 hours.
            </Text>
          </View>
          <Switch
            value={settings?.development_mode === 'on'}
            disabled={settings === null || busy}
            onValueChange={(v) =>
              updateSetting('development_mode', v ? 'on' : 'off')
            }
            trackColor={{ true: colors.accent, false: colors.border }}
          />
        </View>
        <View style={styles.divider} />
        <View style={styles.switchRow}>
          <View style={styles.switchText}>
            <Text style={styles.settingName}>Always Use HTTPS</Text>
            <Text style={styles.settingHint}>
              Redirect all HTTP requests to HTTPS.
            </Text>
          </View>
          <Switch
            value={settings?.always_use_https === 'on'}
            disabled={settings === null || busy}
            onValueChange={(v) =>
              updateSetting('always_use_https', v ? 'on' : 'off')
            }
            trackColor={{ true: colors.accent, false: colors.border }}
          />
        </View>
        <View style={styles.divider} />
        <View style={styles.switchRow}>
          <View style={styles.switchText}>
            <Text style={styles.settingName}>Brotli compression</Text>
            <Text style={styles.settingHint}>
              Compress responses with Brotli for supporting browsers.
            </Text>
          </View>
          <Switch
            value={settings?.brotli === 'on'}
            disabled={settings === null || busy}
            onValueChange={(v) => updateSetting('brotli', v ? 'on' : 'off')}
            trackColor={{ true: colors.accent, false: colors.border }}
          />
        </View>
        <View style={styles.divider} />
        <Text style={styles.settingName}>SSL mode</Text>
        <View style={styles.segmentWrap}>
          <SegmentedControl
            options={SSL_OPTIONS}
            value={String(settings?.ssl ?? '')}
            disabled={settings === null || busy}
            onChange={(v) => updateSetting('ssl', v)}
          />
        </View>
        <View style={styles.divider} />
        <Text style={styles.settingName}>Security level</Text>
        <View style={styles.segmentWrap}>
          <SegmentedControl
            options={SECURITY_OPTIONS}
            value={String(settings?.security_level ?? '')}
            disabled={settings === null || busy}
            onChange={(v) => updateSetting('security_level', v)}
          />
        </View>
        <View style={styles.divider} />
        <Text style={styles.settingName}>Cache level</Text>
        <View style={styles.segmentWrap}>
          <SegmentedControl
            options={CACHE_OPTIONS}
            value={String(settings?.cache_level ?? '')}
            disabled={settings === null || busy}
            onChange={(v) => updateSetting('cache_level', v)}
          />
        </View>
        {busy ? (
          <Text style={styles.savingNote}>Saving…</Text>
        ) : null}
      </View>

      <Text style={styles.sectionTitle}>Manage</Text>
      <PrimaryButton
        title="DNS records"
        onPress={() =>
          router.push({ pathname: '/zone/[id]/dns', params: { id: zone.id } })
        }
      />
      <PrimaryButton
        title={purging ? 'Purging…' : 'Purge cache (everything)'}
        onPress={confirmPurge}
        loading={purging}
        danger
        style={styles.purgeBtn}
      />
      {purgeDone ? (
        <Text style={styles.purgeDone}>Cache purged. It will refill as visitors arrive.</Text>
      ) : null}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Purge specific URLs</Text>
        <TextInput
          value={purgeUrls}
          onChangeText={setPurgeUrls}
          placeholder={'https://example.com/page\nhttps://example.com/image.png'}
          placeholderTextColor={colors.faint}
          autoCapitalize="none"
          autoCorrect={false}
          multiline
          style={styles.urlInput}
        />
        <PrimaryButton
          title={purgingUrls ? 'Purging…' : 'Purge these URLs'}
          onPress={purgeByUrls}
          loading={purgingUrls}
          style={styles.purgeBtn}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xl },
  zoneName: { color: colors.text, fontSize: 24, fontWeight: '700' },
  zoneMeta: { color: colors.muted, fontSize: 14 },
  sectionTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
    marginTop: spacing.md,
  },
  statRow: { flexDirection: 'row', gap: spacing.md },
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
    marginBottom: spacing.md,
  },
  cardNote: { color: colors.muted, fontSize: 14, lineHeight: 20 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  switchText: { flex: 1 },
  settingName: { color: colors.text, fontSize: 16, fontWeight: '600' },
  settingHint: { color: colors.muted, fontSize: 13, marginTop: 2, lineHeight: 18 },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.lg,
  },
  segmentWrap: { marginTop: spacing.sm },
  savingNote: { color: colors.accent, fontSize: 13, marginTop: spacing.md },
  actionError: { color: colors.danger, fontSize: 14 },
  purgeBtn: { marginTop: spacing.sm },
  purgeDone: { color: colors.success, fontSize: 14 },
  urlInput: {
    backgroundColor: colors.cardAlt,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    color: colors.text,
    fontSize: 14,
    fontFamily: 'monospace',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    minHeight: 76,
    textAlignVertical: 'top',
  },
});
