import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ApiError } from '../src/api/cloudflare';
import { PrimaryButton } from '../src/components/ui';
import { useAuth } from '../src/store/auth';
import { colors, radius, spacing } from '../src/theme';

const CREATE_TOKEN_URL = 'https://dash.cloudflare.com/profile/api-tokens';

export default function SignIn() {
  const { signIn } = useAuth();
  const [token, setToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setError(null);
    setSubmitting(true);
    try {
      await signIn(token);
      // The auth gate in the root layout redirects once the token is stored.
    } catch (e) {
      setError(
        e instanceof ApiError
          ? e.message
          : 'Could not verify that token. Try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.mark}>
            <Text style={styles.markGlyph}>☁</Text>
          </View>
          <Text style={styles.title}>Cf-mobile</Text>
          <Text style={styles.subtitle}>
            Your Cloudflare account, in your pocket. Zones, DNS, cache and
            traffic, managed from your phone.
          </Text>

          <Text style={styles.label}>API token</Text>
          <TextInput
            value={token}
            onChangeText={setToken}
            placeholder="Paste your Cloudflare API token"
            placeholderTextColor={colors.faint}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            editable={!submitting}
            style={styles.input}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}

          <PrimaryButton
            title="Sign in"
            onPress={submit}
            loading={submitting}
            disabled={token.trim().length === 0}
            style={styles.submit}
          />

          <Pressable
            accessibilityRole="link"
            onPress={() => Linking.openURL(CREATE_TOKEN_URL)}
            style={styles.linkWrap}
          >
            <Text style={styles.link}>Create a token in the dashboard</Text>
          </Pressable>

          <Text style={styles.note}>
            A user token with Zone Read, DNS Edit, Cache Purge and Analytics
            Read permissions covers everything in this version. Account-owned
            tokens (created under Manage Account, API Tokens in the dashboard)
            work too. Your token never leaves this device: it is stored in
            the iOS Keychain or Android Keystore and sent only to
            api.cloudflare.com.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  mark: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  markGlyph: { fontSize: 38, color: '#fff' },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    color: colors.text,
    fontSize: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  error: {
    color: colors.danger,
    fontSize: 14,
    marginTop: spacing.sm,
  },
  submit: { marginTop: spacing.lg },
  linkWrap: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginTop: spacing.sm,
  },
  link: {
    color: colors.accent,
    fontSize: 15,
    fontWeight: '600',
  },
  note: {
    color: colors.faint,
    fontSize: 13,
    lineHeight: 19,
    marginTop: spacing.md,
  },
});
