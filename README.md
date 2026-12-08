# Atividade – Hook useEffect (React Native + Expo)

O app tem duas abas (Contador e Título) e mostra a mensagem de boas-vindas ao abrir.

## Exercícios

- **Exercício 1 – `src/telas/BoasVindas.js`**
  `useEffect` com array de dependências vazio dispara `Alert.alert` com "Bem-vindo ao sistema!" uma única vez, na montagem.

- **Exercício 2 – `src/telas/ContadorMonitorado.js`**
  Contador com `useState`, botões Aumentar/Diminuir e `useEffect` observando `[contador]`, que escreve "O contador foi alterado!" no console a cada mudança. Um `useRef` evita o log na primeira renderização, quando o valor ainda não mudou.

- **Exercício 3 – `src/telas/TituloDinamico.js`**
  Campo de texto para o nome; um `useEffect` observando `[nome]` atualiza o título da tela no formato "Olá, João!". Na versão web, também muda o título da aba.

## Como executar

```bash
npm install
npx expo start
```

Leia o QR Code com o app Expo Go.
