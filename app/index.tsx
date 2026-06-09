import { View, Text, StyleSheet } from 'react-native';
import { useGlobal } from '../context/GlobalState';

export default function Home() {
  const { dados } = useGlobal();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Space Predictive Analytics</Text>
      <Text style={styles.subtitulo}>Visão Geral da Missão</Text>
      
      <View style={[styles.card, { borderColor: dados.alerta ? '#ff3333' : '#33cc33' }]}>
        <Text style={styles.label}>Risco de Impacto Orbital</Text>
        <Text style={styles.valor}>{dados.riscoImpacto}%</Text>
        <Text style={[styles.status, { color: dados.alerta ? '#ff3333' : '#33cc33' }]}>
          STATUS: {dados.statusOrbital}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#05070a', padding: 20, alignItems: 'center' },
  titulo: { color: '#00d4ff', fontSize: 26, fontWeight: 'bold', marginTop: 40, textAlign: 'center' },
  subtitulo: { color: '#888', fontSize: 16, marginBottom: 30 },
  card: { width: '100%', padding: 30, borderWidth: 2, borderRadius: 15, backgroundColor: '#0b0e14', alignItems: 'center' },
  label: { color: '#fff', fontSize: 18, marginBottom: 10 },
  valor: { color: '#fff', fontSize: 48, fontWeight: 'bold' },
  status: { fontSize: 20, fontWeight: 'bold', marginTop: 20 }
});