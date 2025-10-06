export interface GuestMenuScreen {
  id: string; 
  name: string;
  description: string;
  course: 'Starters' | 'Mains' | 'Desserts';
  price:number;
}

// GuestMenuScreen.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const GuestMenuScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Guest Menu (To be implemented in PoE)</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#FFF' },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: '#000' },
});

export default GuestMenuScreen;