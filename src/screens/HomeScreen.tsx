import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mechanix On Duty</Text>
      <Button title="Find Nearby Mechanics" onPress={() => navigation.navigate('MechanicList')} />
      <Button title="Book a Service" onPress={() => navigation.navigate('Booking')} />
      <Button title="Emergency Help" onPress={() => navigation.navigate('Emergency')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, textAlign: 'center', marginBottom: 30 }
});
