import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useState } from 'react';

export default function ReviewsScreen() {
  const [text, setText] = useState('');
  const [reviews, setReviews] = useState([
    { id: '1', text: 'приятное и тихое место', date: '02.12.2026', rating: 5 }
  ]);

  const submitReview = () => {
    if (!text.trim()) return;
    const newReview = { id: Date.now().toString(), text, date: new Date().toLocaleDateString('ru-RU'), rating: 5 };
    setReviews([newReview, ...reviews]);
    setText('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Оставьте отзыв</Text>
      
      <View style={styles.form}>
        <Text style={styles.label}>Общая оценка: ★★★★★</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Расскажите, как вам место..."
          value={text}
          onChangeText={setText}
          multiline
        />
        
        <TouchableOpacity style={styles.btn} onPress={submitReview}>
          <Text style={styles.btnText}>Отправить отзыв</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>Последние отзывы</Text>
      <FlatList
        data={reviews}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.reviewCard}>
            <Text style={styles.stars}>{"★".repeat(item.rating)}</Text>
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.reviewText}>{item.text}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f6', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#2c3e50', marginBottom: 15 },
  form: { backgroundColor: 'white', padding: 20, borderRadius: 15, marginBottom: 20, elevation: 2 },
  label: { fontSize: 16, color: '#333', marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 15, minHeight: 80, textAlignVertical: 'top', marginBottom: 15 },
  btn: { backgroundColor: '#27ae60', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnText: { color: 'white', fontWeight: 'bold' },
  reviewCard: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 10, borderLeftWidth: 4, borderLeftColor: '#f1c40f' },
  stars: { color: '#f1c40f', fontSize: 16, marginBottom: 5 },
  date: { color: '#999', fontSize: 12, marginBottom: 5 },
  reviewText: { color: '#333' }
});