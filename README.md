# Galeria de Imagens com Mapa e Persistência Local (SQLite)

Aplicativo mobile desenvolvido em React Native (Expo) focado em funcionamento offline-first. O app permite o cadastro de imagens com georreferenciamento, salvando os dados localmente no dispositivo.

## 🚀 Funcionalidades

- **Captura e Seleção de Imagens:** Integração com a galeria do dispositivo.
- **Geolocalização:** Captura automática de Latitude e Longitude no momento do cadastro.
- **Persistência Local:** Utilização do `expo-sqlite` com SQL parametrizado para garantir o funcionamento offline e segurança dos dados.
- **CRUD Completo:** Listagem, Busca por Título, Edição de Título e Exclusão de registros.
- **Visualização em Mapa:** Exibição de todas as fotos georreferenciadas através de marcadores (Pins) interativos.

## 🧰 Tecnologias Utilizadas

- React Native + Expo
- React Navigation (Bottom Tabs)
- `expo-sqlite` (Camada de persistência local)
- `expo-image-picker` (Acesso à mídia)
- `expo-location` (GPS)
- `react-native-maps` (Mapas)

## 📦 Como rodar o projeto

1. Certifique-se de ter o Node.js instalado.
2. Clone este repositório.
3. Acesse a pasta do projeto via terminal e instale as dependências:
   ```bash
   npm install

   Você vai copiar exatamente o que está dentro do bloco de código abaixo.

Não precisa mudar nada. Crie um arquivo chamado README.md solto na raiz do seu projeto (junto com o App.js e o package.json) e cole isto:

Markdown
# Galeria de Imagens com Mapa e Persistência Local (SQLite)

Aplicativo mobile desenvolvido em React Native (Expo) focado em funcionamento offline-first. O app permite o cadastro de imagens com georreferenciamento, salvando os dados localmente no dispositivo.

## 🚀 Funcionalidades

- **Captura e Seleção de Imagens:** Integração com a galeria do dispositivo.
- **Geolocalização:** Captura automática de Latitude e Longitude no momento do cadastro.
- **Persistência Local:** Utilização do `expo-sqlite` com SQL parametrizado para garantir o funcionamento offline e segurança dos dados.
- **CRUD Completo:** Listagem, Busca por Título, Edição de Título e Exclusão de registros.
- **Visualização em Mapa:** Exibição de todas as fotos georreferenciadas através de marcadores (Pins) interativos.

## 🧰 Tecnologias Utilizadas

- React Native + Expo
- React Navigation (Bottom Tabs)
- `expo-sqlite` (Camada de persistência local)
- `expo-image-picker` (Acesso à mídia)
- `expo-location` (GPS)
- `react-native-maps` (Mapas)

## 📦 Como rodar o projeto

1. Certifique-se de ter o Node.js instalado.
2. Clone este repositório.
3. Acesse a pasta do projeto via terminal e instale as dependências:
   ```bash
   npm install

4. Inicie o servidor do Expo:

Bash
npx expo start
5. Escaneie o QR Code com o aplicativo Expo Go no seu celular (iOS/Android) ou rode no emulador.

🏗️ Estrutura do Banco de Dados
A persistência foi isolada na camada de repositório (src/repositories) e o banco utiliza a seguinte tabela base:

SQL
CREATE TABLE IF NOT EXISTS photos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  image_uri TEXT NOT NULL,
  latitude REAL,
  longitude REAL,
  created_at TEXT NOT NULL
);