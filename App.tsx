import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Halo semuanya</Text>
      <Text>Selamat datang di aplikasi React Native</Text>
      <Text>Ini adalah contoh aplikasi sederhana</Text>
      <Text>Semoga bermanfaat!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ff0000ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: 'green'
  }
});
