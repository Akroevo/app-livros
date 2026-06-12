# App - Catalogo de Livros

Aplicativo mobile para gerenciamento de livros, desenvolvido com React Native e Expo.

## Instalação

```bash
git clone https://github.com/SEU_USUARIO/app-livros.git
cd app-livros
npm install
```

## Configuração

Em `src/services/api.js`, troque o IP pelo IP da sua máquina na rede local:

```js
const API_URL = 'http://SEU_IP:3000/api';
```

Para descobrir seu IP, rode `ipconfig` no terminal (Windows) e use o valor de "Endereco IPv4".

## Execução

```bash
npx expo start
```

Escaneie o QR code com o app Expo Go no celular. O celular e o computador precisam estar na mesma rede Wi-Fi.
