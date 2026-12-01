import React from 'react';
import { View } from 'react-native';

import { colors } from '../src/theme';

/** The root layout's auth gate redirects from here on launch. */
export default function Index() {
  return <View style={{ flex: 1, backgroundColor: colors.bg }} />;
}
