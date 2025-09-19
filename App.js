import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import Cadastro from './componentes/Cadastro';
import Login from './componentes/Login';
import Gemini from './componentes/Gemini';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Marcelo app</Text>
      <Gemini />
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f7', // Fundo claro (padrão do iOS)
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#000', // Texto preto
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
