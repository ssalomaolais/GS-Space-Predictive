import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useGlobal } from '../context/GlobalState';

export default function Config() {
  const { dados, setDados } = useGlobal();
  const [novoLimite, setNovoLimite] = useState(dados.limiteAlerta.toString());

  const salvarConfiguracao = async () => {
    const limiteNum = parseInt(novoLimite);
    
    if (isNaN(limiteNum) || limiteNum < 1 || limiteNum > 99) {
      Alert.alert('Erro', 'Insira um valor numérico entre 1 e 99.');
      return;
    }

    try {
      await AsyncStorage.setItem('@limite_alerta', limiteNum.toString());
      setDados((prev: any) => ({ ...prev, limiteAlerta: limiteNum }));
      Alert.alert('Sucesso', 'Limite de alerta atualizado!');
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível salvar a configuração.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Configurações do Sistema</Text>
      
      <View style={styles.form}>
        <Text style={styles.label}>Sensibilidade do Alerta de Impacto (%)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={novoLimite}
          onChangeText={setNovoLimite}
          placeholder="Ex: 80"
          placeholderTextColor="#555"
        />
        
        <TouchableOpacity style={styles.botao} onPress={salvarConfiguracao}>
          <Text style={styles.textoBotao}>Salvar Parâmetros</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#05070a', padding: 20 },
  titulo: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 30 },
  form: { backgroundColor: '#0b0e14', padding: 20, borderRadius: 10 },
  label: { color: '#888', fontSize: 16, marginBottom: 10 },
  input: { backgroundColor: '#1a1d24', color: '#fff', fontSize: 18, padding: 15, borderRadius: 8, marginBottom: 20, borderWidth: 1, borderColor: '#333' },
  botao: { backgroundColor: '#00d4ff', padding: 15, borderRadius: 8, alignItems: 'center' },
  textoBotao: { color: '#000', fontSize: 16, fontWeight: 'bold' }
});