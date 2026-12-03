import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>Найди идеальное тихое место для работы</Text>
        <Text style={styles.subtitle}>
          Wi-Fi, розетки и тишина. Бронируй коворкинги, кафе и библиотеки.
        </Text>
        <TouchableOpacity style={styles.btn} onPress={() => router.push('/map')}>
          <Text style={styles.btnText}>Найти место рядом</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnOutline} onPress={() => router.push('/profile')}>
          <Text style={styles.btnOutlineText}>Мой профиль</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Почему QuietSpot?</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardIcon}>📍</Text>
        <Text style={styles.cardTitle}>Места рядом</Text>
        <Text style={styles.cardText}>Показываем только те места, где реально есть свободные места и хороший интернет.</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardIcon}>🤫</Text>
        <Text style={styles.cardTitle}>Оценка тишины</Text>
        <Text style={styles.cardText}>Пользователи оценивают уровень шума, чтобы вы могли выбрать место для работы.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f6', padding: 20 },
  hero: { marginVertical: 30 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#2c3e50', marginBottom: 15 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 20 },
  btn: { backgroundColor: '#27ae60', padding: 15, borderRadius: 30, alignItems: 'center', marginBottom: 10 },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  btnOutline: { borderColor: '#27ae60', borderWidth: 1, padding: 15, borderRadius: 30, alignItems: 'center' },
  btnOutlineText: { color: '#27ae60', fontWeight: 'bold', fontSize: 16 },
  sectionTitle: { fontSize: 24, fontWeight: 'bold', color: '#2c3e50', marginVertical: 20 },
  card: { backgroundColor: 'white', padding: 20, borderRadius: 15, marginBottom: 15, elevation: 2 },
  cardIcon: { fontSize: 30, marginBottom: 10 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#2c3e50', marginBottom: 5 },
  cardText: { color: '#666' }
});