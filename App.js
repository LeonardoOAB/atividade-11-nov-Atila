import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import BoasVindas from './src/telas/BoasVindas';
import ContadorMonitorado from './src/telas/ContadorMonitorado';
import TituloDinamico from './src/telas/TituloDinamico';

// Abas de navegação simples, sem biblioteca externa
const ABAS = [
  { id: 'contador', rotulo: 'Contador' },
  { id: 'titulo', rotulo: 'Título' },
];

export default function App() {
  const [abaAtual, setAbaAtual] = useState('contador');

  return (
    <View style={estilos.app}>
      <StatusBar style="dark" />

      {/* Exercício 1: fica sempre montado para disparar o alert ao abrir o app */}
      <BoasVindas />

      <View style={estilos.abas}>
        {ABAS.map((aba) => {
          const ativa = aba.id === abaAtual;
          return (
            <Pressable
              key={aba.id}
              onPress={() => setAbaAtual(aba.id)}
              style={[estilos.aba, ativa && estilos.abaAtiva]}
            >
              <Text style={[estilos.textoAba, ativa && estilos.textoAbaAtiva]}>
                {aba.rotulo}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={estilos.corpo}>
        {abaAtual === 'contador' ? <ContadorMonitorado /> : <TituloDinamico />}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#fff7ed',
    paddingTop: 50,
  },
  abas: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: '#fed7aa',
    borderRadius: 999,
    padding: 4,
  },
  aba: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: 'center',
  },
  abaAtiva: {
    backgroundColor: '#ea580c',
  },
  textoAba: {
    fontWeight: '600',
    color: '#9a3412',
  },
  textoAbaAtiva: {
    color: '#ffffff',
  },
  corpo: {
    flex: 1,
    padding: 20,
  },
});
