import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';

export default function ProfileScreen() {
  const [bookings, setBookings] = useState([
    { id: '1', place: 'Библиотека', date: '2026-12-02', time: '16:00' },
    { id: '2', place: 'Тихий час', date: '2026-12-02', time: '18:00' },
  ]);

  const cancelBooking = (id: string) => {
    Alert.alert('Отмена', 'Вы уверены, что хотите отменить бронь?', [
      { text: 'Нет', style: 'cancel' },
      { text: 'Да', onPress: () => setBookings(bookings.filter(b => b.id !== id)) }
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.userCard}>
        <View style={styles.avatar}><Text style={styles.avatarText}>А</Text></View>
        <View>
          <Text style={styles.name}>Александр</Text>
          <Text style={styles.email}>alex@example.com</Text>
        </View>
      </View>

      <Text style={styles.title}>Мои брони</Text>
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.bookingCard}>
            <View>
              <Text style={styles.bookingPlace}>{item.place}</Text>
              <Text style={styles.bookingDate}>📅 {item.date} в {item.time}</Text>
            </View>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => cancelBooking(item.id)}>
              <Text style={styles.cancelText}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f6', padding: 20 },
  userCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 20, borderRadius: 15, marginBottom: 30, elevation: 2 },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#27ae60', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  avatarText: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  name: { fontSize: 18, fontWeight: 'bold', color: '#2c3e50' },
  email: { color: '#666' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#2c3e50', marginBottom: 15 },
  bookingCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 10, borderLeftWidth: 4, borderLeftColor: '#27ae60' },
  bookingPlace: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50' },
  bookingDate: { color: '#666', marginTop: 5 },
  cancelBtn: { backgroundColor: '#ffebee', width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  cancelText: { color: '#e53935', fontWeight: 'bold' },
});