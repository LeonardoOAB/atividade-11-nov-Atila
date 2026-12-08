import { useEffect } from 'react';
import { Alert } from 'react-native';

// Exercício 1 - Mensagem de boas-vindas
const BoasVindas = () => {
  useEffect(() => {
    // Dependências vazias = executa uma única vez, na montagem
    Alert.alert('Olá!', 'Bem-vindo ao sistema!', [{ text: 'Entrar' }]);
  }, []);

  return null;
};

export default BoasVindas;
