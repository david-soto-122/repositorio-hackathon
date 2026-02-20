import { StyleSheet, Text, View } from 'react-native';


// or any files within the Snack
import AssetExample from './screens/playlistscreen.js';

export default function App() {
  return (
    <View style={styles.container}>
        <AssetExample />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
});
