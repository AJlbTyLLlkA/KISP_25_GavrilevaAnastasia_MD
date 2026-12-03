import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const places = [
  { id: '1', name: 'Коворкинг "Тихий час"', address: 'ул. Ленина, 10', price: '300 ₽/час', icon: '💻' },
  { id: '2', name: 'Кофейня "Библиотека"', address: 'пр. Мира, 25', price: 'Бесплатно (при покупке кофе)', icon: '☕' },
  { id: '3', name: 'Антикафе "Zona"', address: 'ул. Пушкина, 5', price: '2 ₽/минута', icon: '🎮' },
];

export default function MapScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Места рядом</Text>
      <FlatList
        data={places}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => router.push({ pathname: '/booking', params: { place: item.name } })}
          >
            <Text style={styles.icon}>{item.icon}</Text>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.address}>📍 {item.address}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f6', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2c3e50', marginBottom: 20 },
  card: { flexDirection: 'row', backgroundColor: 'white', padding: 15, borderRadius: 15, marginBottom: 15, elevation: 2, alignItems: 'center' },
  icon: { fontSize: 30, marginRight: 15 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50' },
  address: { color: '#666', fontSize: 14, marginVertical: 3 },
  price: { color: '#27ae60', fontWeight: 'bold', fontSize: 14 },
});