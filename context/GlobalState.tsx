import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GlobalContext = createContext<any>(null);

export const GlobalProvider = ({ children }: any) => {
  const [dados, setDados] = useState({
    energia: 100,
    statusOrbital: 'Estável',
    riscoImpacto: 0,
    alerta: false,
    limiteAlerta: 80
  });

  useEffect(() => {
    const carregarConfiguracoes = async () => {
      try {
        const limiteSalvo = await AsyncStorage.getItem('@limite_alerta');
        if (limiteSalvo !== null) {
          setDados(prev => ({ ...prev, limiteAlerta: parseInt(limiteSalvo) }));
        }
      } catch (e) {}
    };
    carregarConfiguracoes();
  }, []);

  useEffect(() => {
    const intervalo = setInterval(() => {
      const novaEnergia = Math.floor(Math.random() * (100 - 10 + 1) + 10);
      const novoRisco = Math.floor(Math.random() * 100);
      
      setDados(prev => ({
        ...prev,
        energia: novaEnergia,
        statusOrbital: novoRisco > prev.limiteAlerta ? 'CRÍTICO' : 'Estável',
        riscoImpacto: novoRisco,
        alerta: novoRisco > prev.limiteAlerta
      }));
    }, 3000);
    return () => clearInterval(intervalo);
  }, [dados.limiteAlerta]);

  return (
    <GlobalContext.Provider value={{ dados, setDados }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobal = () => useContext(GlobalContext);