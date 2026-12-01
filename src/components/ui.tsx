import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { colors, radius, spacing } from '../theme';
import { formatDayLabel } from '../utils/format';

export function LoadingView({ label }: { label?: string }) {
  return (
    <View style={styles.centered}>
      <ActivityIndicator color={colors.accent} size="large" />
      {label ? <Text style={styles.centeredLabel}>{label}</Text> : null}
    </View>
  );
}

export function ErrorView({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <View style={styles.centered}>
      <Text style={styles.errorTitle}>Something went wrong</Text>
      <Text style={styles.centeredLabel}>{message}</Text>
      {onRetry ? (
        <PrimaryButton title="Try again" onPress={onRetry} style={styles.retry} />
      ) : null}
    </View>
  );
}

export function EmptyView({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <View style={styles.centered}>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.centeredLabel}>{message}</Text>
    </View>
  );
}

export function PrimaryButton({
  title,
  onPress,
  loading,
  disabled,
  danger,
  style,
}: {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  danger?: boolean;
  style?: object;
}) {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        danger ? styles.buttonDanger : styles.buttonPrimary,
        isDisabled && styles.buttonDisabled,
        pressed && !isDisabled && styles.buttonPressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={styles.buttonText}>{title}</Text>
      )}
    </Pressable>
  );
}

export function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      {sub ? <Text style={styles.statSub}>{sub}</Text> : null}
    </View>
  );
}

export interface BarDatum {
  date: string;
  value: number;
}

/** Minimal bar chart drawn from plain Views — no chart dependency. */
export function BarChart({
  data,
  height = 120,
}: {
  data: BarDatum[];
  height?: number;
}) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <View>
      <View style={[styles.chartRow, { height }]}>
        {data.map((d) => (
          <View key={d.date} style={styles.chartCol}>
            <View
              style={[
                styles.chartBar,
                { height: Math.max(3, (d.value / max) * (height - 8)) },
              ]}
            />
          </View>
        ))}
      </View>
      <View style={styles.chartLabels}>
        {data.map((d) => (
          <View key={d.date} style={styles.chartCol}>
            <Text style={styles.chartLabel}>{formatDayLabel(d.date)}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function SegmentedControl({
  options,
  value,
  onChange,
  disabled,
}: {
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <View style={styles.segmentRow}>
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            accessibilityRole="button"
            disabled={disabled}
            onPress={() => onChange(opt.value)}
            style={[
              styles.segment,
              selected && styles.segmentSelected,
              disabled && styles.buttonDisabled,
            ]}
          >
            <Text style={[styles.segmentText, selected && styles.segmentTextSelected]}>
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Badge({ label, tone }: { label: string; tone?: 'ok' | 'warn' | 'muted' }) {
  return (
    <View
      style={[
        styles.badge,
        tone === 'ok' && styles.badgeOk,
        tone === 'warn' && styles.badgeWarn,
      ]}
    >
      <Text
        style={[
          styles.badgeText,
          tone === 'ok' && styles.badgeTextOk,
          tone === 'warn' && styles.badgeTextWarn,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    backgroundColor: colors.bg,
  },
  centeredLabel: {
    color: colors.muted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: spacing.md,
    lineHeight: 20,
  },
  errorTitle: {
    color: colors.danger,
    fontSize: 17,
    fontWeight: '600',
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '600',
  },
  retry: {
    marginTop: spacing.lg,
    alignSelf: 'stretch',
  },
  button: {
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
  },
  buttonPrimary: {
    backgroundColor: colors.accent,
  },
  buttonDanger: {
    backgroundColor: colors.danger,
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    minWidth: 140,
  },
  statValue: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
  },
  statLabel: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statSub: {
    color: colors.faint,
    fontSize: 12,
    marginTop: 2,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },
  chartCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  chartBar: {
    width: '70%',
    backgroundColor: colors.accent,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  chartLabels: {
    flexDirection: 'row',
    gap: 6,
    marginTop: spacing.sm,
  },
  chartLabel: {
    color: colors.faint,
    fontSize: 10,
  },
  segmentRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  segment: {
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardAlt,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  segmentSelected: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accent,
  },
  segmentText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '500',
  },
  segmentTextSelected: {
    color: colors.accent,
  },
  badge: {
    borderRadius: 999,
    backgroundColor: colors.cardAlt,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  badgeOk: {
    borderColor: colors.success,
  },
  badgeWarn: {
    borderColor: colors.warning,
  },
  badgeText: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '600',
  },
  badgeTextOk: {
    color: colors.success,
  },
  badgeTextWarn: {
    color: colors.warning,
  },
});
