import { Tabs } from 'expo-router';
import { GlobalProvider } from '../context/GlobalState';

export default function Layout() {
  return (
    <GlobalProvider>
      <Tabs screenOptions={{ 
        headerStyle: { backgroundColor: '#0b0e14' }, 
        headerTintColor: '#fff',
        tabBarStyle: { backgroundColor: '#0b0e14', borderTopWidth: 0 },
        tabBarActiveTintColor: '#00d4ff',
        tabBarInactiveTintColor: '#555'
      }}>
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="sensores" options={{ title: 'Sensores' }} />
        <Tabs.Screen name="energia" options={{ title: 'Energia' }} />
        <Tabs.Screen name="config" options={{ title: 'Configurações' }} />
      </Tabs>
    </GlobalProvider>
  );
}