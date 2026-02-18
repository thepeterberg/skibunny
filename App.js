import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import SkiMap from './src/components/SkiMap';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" translucent />
      <SkiMap />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
