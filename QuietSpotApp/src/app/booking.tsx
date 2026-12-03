import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

export default function BookingScreen() {
  const { place } = useLocalSearchParams();
  const router = useRouter();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const times = ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00'];

  const handleBook = () => {
    if (!selectedTime) {
      alert('Выберите время!');
      return;
    }
    alert(`Вы успешно забронировали ${place} на ${selectedTime}`);
    router.push('/profile'); // Переходим в профиль после брони
  };

  return (
    <View style={styles.container}>
      <Text style={styles.placeName}>{place || 'Коворкинг'}</Text>
      
      <Text style={styles.label}>Выберите время:</Text>
      <View style={styles.timeGrid}>
        {times.map(time => (
          <TouchableOpacity 
            key={time} 
            style={[styles.timeSlot, selectedTime === time && styles.timeSlotActive]}
            onPress={() => setSelectedTime(time)}
          >
            <Text style={[styles.timeText, selectedTime === time && styles.timeTextActive]}>{time}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.total}>
        <Text style={styles.totalLabel}>Итого:</Text>
        <Text style={styles.totalPrice}>600 ₽</Text>
      </View>

      <TouchableOpacity style={styles.btn} onPress={handleBook}>
        <Text style={styles.btnText}>Забронировать и оплатить</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f6', padding: 20 },
  placeName: { fontSize: 24, fontWeight: 'bold', color: '#2c3e50', marginBottom: 20, textAlign: 'center' },
  label: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 30 },
  timeSlot: { width: '30%', padding: 15, borderWidth: 1, borderColor: '#ccc', borderRadius: 10, alignItems: 'center', backgroundColor: 'white' },
  timeSlotActive: { backgroundColor: '#27ae60', borderColor: '#27ae60' },
  timeText: { color: '#333', fontWeight: 'bold' },
  timeTextActive: { color: 'white' },
  total: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#ddd', paddingTop: 20, marginBottom: 20 },
  totalLabel: { fontSize: 20, fontWeight: 'bold', color: '#2c3e50' },
  totalPrice: { fontSize: 24, fontWeight: 'bold', color: '#27ae60' },
  btn: { backgroundColor: '#27ae60', padding: 18, borderRadius: 10, alignItems: 'center' },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 18 }
});