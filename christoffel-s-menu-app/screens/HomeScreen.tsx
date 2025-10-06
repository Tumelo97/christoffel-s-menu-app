import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Animated, { FadeIn } from 'react-native-reanimated';
import { MenuItem } from '../types/MenuItem';

interface HomeScreenProps {
  menu: MenuItem[];
  setMenu: React.Dispatch<React.SetStateAction<MenuItem[]>>;
}

const COURSES: ('Starters' | 'Mains' | 'Desserts')[] = ['Starters', 'Mains', 'Desserts'];

const HomeScreen: React.FC<HomeScreenProps> = ({ menu, setMenu }) => {
  const [name, setName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [course, setCourse] = useState<'Starters' | 'Mains' | 'Desserts'>('Starters');
  const [price, setPrice] = useState<string>('');

  const handleAddItem = () => {
    if (!name.trim() || !description.trim() || !price.trim() || isNaN(parseFloat(price))) {
      Alert.alert('Error', 'Please fill all fields with valid data (non-empty and numeric price)');
      return;
    }

    const newItem: MenuItem = {
      id: Date.now().toString(),
      name: name.trim(),
      description: description.trim(),
      course,
      price: parseFloat(price),
    };

    setMenu((prevMenu) => [...prevMenu, newItem]);
    setName('');
    setDescription('');
    setPrice('');
  };

  const renderMenuItem = ({ item }: { item: MenuItem }) => (
    <Animated.View entering={FadeIn.duration(500)} style={styles.menuItem}>
      <View style={styles.itemRow}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDescription}>{item.description}</Text>
        <Text style={styles.itemCourse}>{item.course}</Text>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
      </View>
    </Animated.View>
  );

  const totalPrice = menu.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Christoffel's Culinary Experience</Text>

      <View style={styles.summary}>
        <Text style={styles.summaryText}>Total Menu Items: {menu.length}</Text>
        <Text style={styles.summaryText}>Total Price: ${totalPrice}</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Dish Name"
          placeholderTextColor="#888"
        />
        <TextInput
          style={[styles.input, styles.multiline]}
          value={description}
          onChangeText={setDescription}
          placeholder="Description"
          placeholderTextColor="#888"
          multiline
        />
        <Picker
          selectedValue={course}
          onValueChange={(value) => setCourse(value as 'Starters' | 'Mains' | 'Desserts')}
          style={styles.picker}
        >
          {COURSES.map((course) => (
            <Picker.Item key={course} label={course} value={course} />
          ))}
        </Picker>
        <TextInput
          style={styles.input}
          value={price}
          onChangeText={setPrice}
          placeholder="Price"
          placeholderTextColor="#888"
          keyboardType="numeric"
        />
        <Button title="Add Item" onPress={handleAddItem} color="#FFD700" />
      </View>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={renderMenuItem}
        ListHeaderComponent={<Text style={styles.listHeader}>Menu</Text>}
        ListEmptyComponent={<Text style={styles.empty}>No menu items yet. Add one above!</Text>}
        style={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#FFF' },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: '#000', marginBottom: 16 },
  summary: { marginBottom: 16, padding: 8, backgroundColor: '#F5F5F5', borderRadius: 4 },
  summaryText: { fontSize: 16, color: '#000' },
  form: { marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#888', borderRadius: 4, padding: 8, marginBottom: 8, color: '#000' },
  multiline: { height: 80, textAlignVertical: 'top' },
  picker: { borderWidth: 1, borderColor: '#888', borderRadius: 4, marginBottom: 8 },
  listContainer: { flex: 1 },
  listHeader: { fontSize: 18, fontWeight: 'bold', color: '#000', padding: 8, backgroundColor: '#E0E0E0' },
  menuItem: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#DDD' },
  itemRow: { flexDirection: 'column', justifyContent: 'space-between' },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  itemDescription: { fontSize: 14, color: '#444', marginVertical: 2 },
  itemCourse: { fontSize: 14, color: '#666', marginVertical: 2 },
  itemPrice: { fontSize: 16, fontWeight: 'bold', color: '#FFD700', textAlign: 'right' },
  empty: { textAlign: 'center', color: '#888', marginTop: 16 },
});

export default HomeScreen;