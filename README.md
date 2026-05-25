# 🎮 Rock, Paper, Scissors - Multiplayer Online

Uma implementação avançada do clássico jogo "Rock, Paper, Scissors" com suporte a **multiplayer em tempo real**. Este projeto evolui o desafio original do [Frontend Mentor](https://www.frontendmentor.io/challenges/rock-paper-scissors-game-pTgwgvgH) adicionando uma camada completa de conectividade online usando Socket.IO.

## 📋 Sobre o Projeto

Este é uma versão expandida do desafio **Rock, Paper, Scissors** do Frontend Mentor, transformando um jogo single-player em uma experiência multiplayer completa com arquitetura client-server em tempo real. O projeto demonstra habilidades em **full-stack development**, **real-time communication** e **responsive design**.

## ✨ Funcionalidades Principais

- 🎯 **Multiplayer Online**: Jogue contra outros jogadores em tempo real usando Socket.IO
- 📱 **Design Responsivo**: Layout otimizado para todos os tamanhos de tela
- 💾 **Persistência de Score**: Pontuação mantida durante a sessão
- ⚡ **Arquitetura Moderna**: Backend em TypeScript com Express e Socket.IO
- 🎨 **Estilização com SASS**: Código CSS modular e mantível

## 🛠 Tecnologias Utilizadas

### Backend
- **TypeScript** - Tipagem estática e melhor DX
- **Express.js** - Servidor web
- **Socket.IO** - Comunicação em tempo real (WebSocket)
- **Node.js** - Runtime JavaScript

### Frontend
- **HTML5** - Semântica estruturada
- **CSS3 + SASS** - Estilização modular e reutilizável
- **JavaScript Vanilla** - Lógica do cliente
- **Socket.IO Client** - Conexão com servidor em tempo real

### Ferramentas de Desenvolvimento
- **SASS** - Pré-processador CSS com compilação automática
- **TypeScript Compiler** - Compilação de tipos
- **TSX** - Execução de TypeScript com watch mode

## 🚀 Como Começar

### Pré-requisitos
- Node.js 22+ ou superior
- npm ou bun como gerenciador de pacotes

### Instalação

```bash
# Clone o repositório
git clone https://github.com/Sr-Alex/rock-paper-scissors-master.git
cd rock-paper-scissors-master

# Instale as dependências
npm install
```

### Desenvolvimento

```bash
# Inicia o servidor em modo watch + compila SASS
npm run dev

# Ou execute os comandos separadamente:
npm run sass    # Monitora arquivos SASS
npm run build   # Compila TypeScript
```

O servidor estará disponível em `http://localhost:3000`

## 🏗 Arquitetura

### Backend (Express + Socket.IO)
O servidor gerencia:
- **Salas de Jogo** (`GameRoom`): Cada sala contém dois jogadores
- **Roteamento de Conexões**: Via Socket.IO para comunicação bidirecional
- **Estados de Jogo**: Sincronização entre cliente e servidor

### Frontend (Vanilla JavaScript)
O cliente gerencia:
- **Interface do Usuário**: Renderização baseada em eventos
- **Virtual DOM**: Otimização de re-renders
- **Socket.IO Connection**: Mantém conexão com servidor
- **Eventos de Jogo**: Listeners para movimentos e resultados
