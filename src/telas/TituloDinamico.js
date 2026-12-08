import { useState, useEffect } from 'react';
import { View, Text, TextInput, Platform, StyleSheet } from 'react-native';

const TITULO_PADRAO = 'Olá, visitante!';

// Exercício 3 - Alterando o título
const TituloDinamico = () => {
  const [nome, setNome] = useState('');
  const [tituloTela, setTituloTela] = useState(TITULO_PADRAO);

  useEffect(() => {
    const nomeLimpo = nome.trim();
    const novoTitulo = nomeLimpo.length > 0 ? `Olá, ${nomeLimpo}!` : TITULO_PADRAO;

    setTituloTela(novoTitulo);

    // No navegador, também atualiza o título da aba
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.title = novoTitulo;
    }
  }, [nome]);

  return (
    <View>
      <View style={estilos.barraTitulo}>
        <Text style={estilos.titulo} numberOfLines={1}>
          {tituloTela}
        </Text>
      </View>

      <Text style={estilos.rotulo}>Qual é o seu nome?</Text>
      <TextInput
        style={estilos.entrada}
        value={nome}
        onChangeText={setNome}
        placeholder="Ex.: João"
        placeholderTextColor="#a8a29e"
        autoCapitalize="words"
      />
    </View>
  );
};

const estilos = StyleSheet.create({
  barraTitulo: {
    backgroundColor: '#ea580c',
    borderRadius: 16,
    paddingVertical: 28,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  titulo: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
  rotulo: {
    fontSize: 15,
    color: '#44403c',
    marginBottom: 8,
    fontWeight: '600',
  },
  entrada: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#fdba74',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1c1917',
  },
});

export default TituloDinamico;
