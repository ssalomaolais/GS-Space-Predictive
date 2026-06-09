import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useGlobal } from '../context/GlobalState';

export default function Energia() {
  const { dados } = useGlobal();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Gestão de Energia</Text>
      
      <View style={styles.card}>
        <Text style={styles.label}>Nível da Bateria Orbital</Text>
        <Text style={[styles.valor, { color: dados.energia < 30 ? '#ff3333' : '#33cc33' }]}>
          {dados.energia}%
        </Text>
        
        {dados.energia < 30 && (
          <Text style={styles.alerta}>⚠️ MODO DE ECONOMIA ATIVADO</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#05070a', padding: 20, alignItems: 'center', justifyContent: 'center' },
  titulo: { color: '#00d4ff', fontSize: 26, fontWeight: 'bold', marginBottom: 40 },
  card: { width: '100%', padding: 30, borderWidth: 2, borderColor: '#333', borderRadius: 15, backgroundColor: '#0b0e14', alignItems: 'center' },
  label: { color: '#888', fontSize: 18, marginBottom: 15 },
  valor: { fontSize: 60, fontWeight: 'bold' },
  alerta: { color: '#ff3333', marginTop: 20, fontWeight: 'bold', fontSize: 16 }
});