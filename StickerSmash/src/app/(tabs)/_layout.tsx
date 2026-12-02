import { Tabs } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#ffd33d' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <FontAwesome 
              size={28} 
              name="home" 
              color={typeof color === 'string' ? color : '#fff'} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="clock"
        options={{
          title: 'Clock',
          tabBarIcon: ({ color }) => (
            <FontAwesome 
              size={28} 
              name="clock-o" 
              color={typeof color === 'string' ? color : '#fff'} 
            />
          ),
        }}
      />
    </Tabs>
  );
}