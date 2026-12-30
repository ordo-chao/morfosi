import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNetInfo } from '@react-native-community/netinfo';

export default function NetworkStatus() {
  const netInfo = useNetInfo();

  const isOffline =
    netInfo.isConnected === false ||
    netInfo.isInternetReachable === false;

  if (!isOffline) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        No internet connection. Some features may be unavailable.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#DC2626',
    padding: 10,
    alignItems: 'center',
    marginTop: 20
  },
  text: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});