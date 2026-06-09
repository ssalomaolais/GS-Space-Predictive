import { View, Text, StyleSheet } from 'react-native';
import { useGlobal } from '../context/GlobalState';

export default function Sensores() {
  const { dados } = useGlobal();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Telemetria em Tempo Real</Text>
      
      <View style={styles.grid}>
        <View style={styles.cardInfo}>
          <Text style={styles.label}>Nível de Energia</Text>
          <Text style={[styles.valor, { color: dados.energia < 30 ? '#ffcc00' : '#00d4ff' }]}>
            {dados.energia}%
          </Text>
        </View>

        <View style={styles.cardInfo}>
          <Text style={styles.label}>Limite de Alerta</Text>
          <Text style={styles.valor}>{dados.limiteAlerta}%</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#05070a', padding: 20 },
  titulo: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  grid: { flexDirection: 'row', justifyContent: 'space-between' },
  cardInfo: { width: '48%', backgroundColor: '#0b0e14', padding: 20, borderRadius: 10, alignItems: 'center' },
  label: { color: '#888', fontSize: 14, marginBottom: 10, textAlign: 'center' },
  valor: { color: '#fff', fontSize: 28, fontWeight: 'bold' }
});