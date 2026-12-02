import { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ClockScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Обновляем время каждую секунду
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Очищаем интервал при размонтировании компонента
    return () => clearInterval(timer);
  }, []);

  // Форматируем дату: ДД_ММ_ГГГГ
  const day = String(currentTime.getDate()).padStart(2, '0');
  const month = String(currentTime.getMonth() + 1).padStart(2, '0');
  const year = currentTime.getFullYear();
  const dateString = `${day}_${month}_${year}`;

  // Форматируем время: ЧЧ:ММ:СС
  const timeString = currentTime.toLocaleTimeString('ru-RU');

  return (
    <View style={styles.container}>
      <Text style={styles.timeText}>{timeString}</Text>
      <Text style={styles.dateText}>{dateString}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeText: {
    color: '#fff',
    fontSize: 48,
    fontWeight: 'bold',
  },
  dateText: {
    color: '#fff',
    fontSize: 24,
    marginTop: 10,
  },
});