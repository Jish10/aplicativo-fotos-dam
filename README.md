# Câmara e Galeria — React Native com Expo

Primeira fase do projeto da unidade curricular: tirar fotografias com a câmara do telemóvel, escolher uma ou várias fotografias da galeria e apresentá-las numa grelha de três colunas.

Nesta fase, as fotografias ficam apenas no estado da aplicação. Ao fechar completamente a aplicação, a lista pode voltar vazia. O armazenamento permanente com `expo-file-system` será desenvolvido numa fase posterior, seguindo o PDF da aula.

## 1. Requisitos

- Node.js 22.13 ou superior (o Node.js 24.11.1 que está instalado no computador é compatível).
- npm.
- Expo Go atualizado no telemóvel.

## 2. Instalar o projeto

Abre o PowerShell dentro da pasta `CameraGaleria` e executa:

```bash
npm install
```

## 3. Iniciar a aplicação

```bash
npx expo start
```

Abre o Expo Go no telemóvel e lê o QR Code apresentado no terminal. O telemóvel e o computador devem estar ligados à mesma rede Wi-Fi.

Para iniciar limpando a cache do Metro, se necessário:

```bash
npx expo start -c
```

## 4. Estrutura dos ficheiros

```text
CameraGaleria/
├── App.js
├── app.json
├── babel.config.js
├── index.js
├── package.json
├── README.md
├── .gitignore
└── src/
    ├── components/
    │   ├── AppHeader.js
    │   ├── EmptyGallery.js
    │   ├── PhotoActions.js
    │   ├── PhotoGallery.js
    │   ├── PhotoItem.js
    │   └── StorageNotice.js
    ├── services/
    │   ├── cameraService.js
    │   ├── galleryService.js
    │   └── permissionService.js
    ├── styles/
    │   └── appStyles.js
    └── utils/
        └── photoUtils.js
```

## 5. Responsabilidade de cada ficheiro

### Ficheiros principais

- `App.js`: controla o estado das fotografias e liga os componentes aos serviços.
- `app.json`: configura o nome da aplicação e as mensagens das permissões.
- `package.json`: lista as dependências e os comandos do projeto.
- `index.js`: regista o componente principal da aplicação.

### Componentes (`src/components`)

- `AppHeader.js`: mostra o título e a descrição.
- `PhotoActions.js`: apresenta os botões da câmara e da galeria.
- `PhotoGallery.js`: apresenta a contagem e a grelha com `FlatList` e três colunas.
- `PhotoItem.js`: apresenta uma fotografia individual.
- `EmptyGallery.js`: apresenta a mensagem quando ainda não existem fotografias.
- `StorageNotice.js`: informa que o armazenamento permanente será feito depois.

### Serviços (`src/services`)

- `cameraService.js`: pede permissão e abre a câmara com `launchCameraAsync`.
- `galleryService.js`: pede permissão e abre a galeria com `launchImageLibraryAsync`.
- `permissionService.js`: trata recusas de permissão e, quando necessário, abre as definições.

### Outros (`src/utils` e `src/styles`)

- `photoUtils.js`: prepara os dados das fotografias e evita duplicados.
- `appStyles.js`: guarda os estilos visuais da aplicação.

## 6. Funcionalidades desta fase

1. Pedir permissão para usar a câmara.
2. Tirar uma fotografia com `launchCameraAsync`.
3. Pedir permissão para aceder à galeria.
4. Escolher várias fotografias com `launchImageLibraryAsync`.
5. Apresentar as fotografias numa `FlatList` com três colunas.
6. Tratar permissões recusadas com `canAskAgain` e `Linking.openSettings()`.

## 7. Próxima fase

Depois de testar a câmara e a galeria e fazer o commit no GitHub, será implementado `expo-file-system` para:

1. Criar a pasta `fotos` em `Paths.document`.
2. Copiar as fotografias da cache para essa pasta.
3. Carregar novamente as fotografias quando a aplicação abrir.
4. Apagar uma fotografia com um toque longo.
