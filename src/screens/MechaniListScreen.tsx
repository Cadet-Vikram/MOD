import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MechanicListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Nearby Mechanics will be listed here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18 }
});
