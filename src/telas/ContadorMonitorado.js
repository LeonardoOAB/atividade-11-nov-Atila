import { useState, useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

// Exercício 2 - Contador com monitoramento
const ContadorMonitorado = () => {
  const [contador, setContador] = useState(0);
  const primeiraRenderizacao = useRef(true);

  useEffect(() => {
    // Ignora a primeira execução (montagem), pois ali o contador ainda não mudou
    if (primeiraRenderizacao.current) {
      primeiraRenderizacao.current = false;
      return;
    }
    console.log('O contador foi alterado!');
  }, [contador]);

  // Atualização funcional: usa sempre o valor mais recente do estado
  const aumentar = () => setContador((anterior) => anterior + 1);
  const diminuir = () => setContador((anterior) => anterior - 1);

  return (
    <View style={estilos.cartao}>
      <Text style={estilos.legenda}>Valor atual</Text>
      <Text style={estilos.valor}>{contador}</Text>

      <View style={estilos.linha}>
        <Pressable style={[estilos.botao, estilos.diminuir]} onPress={diminuir}>
          <Text style={estilos.textoBotao}>Diminuir</Text>
        </Pressable>
        <Pressable style={[estilos.botao, estilos.aumentar]} onPress={aumentar}>
          <Text style={estilos.textoBotao}>Aumentar</Text>
        </Pressable>
      </View>

      <Text style={estilos.dica}>Abra o console para ver o monitoramento.</Text>
    </View>
  );
};

const estilos = StyleSheet.create({
  cartao: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  legenda: {
    fontSize: 14,
    color: '#78716c',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  valor: {
    fontSize: 72,
    fontWeight: '800',
    color: '#1c1917',
    marginVertical: 8,
  },
  linha: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  botao: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  diminuir: {
    backgroundColor: '#57534e',
  },
  aumentar: {
    backgroundColor: '#ea580c',
  },
  textoBotao: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  dica: {
    marginTop: 16,
    fontSize: 12,
    color: '#a8a29e',
  },
});

export default ContadorMonitorado;
