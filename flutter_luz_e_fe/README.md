# Luz e Fé - Aplicativo Católico Flutter

Santuário Digital Luz e Fé - Aplicativo de liturgia, orações e santos do dia.

## Pré-requisitos

1. **Instalar Flutter SDK**
   - Baixe em: https://docs.flutter.dev/get-started/install
   - Siga as instruções para seu sistema operacional

2. **Configurar Android Studio** (para desenvolvimento Android)
   - Instale o Android Studio
   - Configure o Android SDK
   - Crie um emulador ou conecte um dispositivo físico

3. **VS Code Extensions**
   - Flutter (por Dart Code)
   - Dart (por Dart Code)

## Estrutura do Projeto

```
flutter_luz_e_fe/
├── lib/
│   ├── main.dart           # Ponto de entrada e UI principal
│   ├── models/
│   │   └── models.dart     # Modelos de dados (Saint, Liturgy, etc.)
│   └── data/
│       └── data.dart       # Dados estáticos (santos, liturgias)
├── android/                # Configuração Android nativa
├── pubspec.yaml            # Dependências e configurações
└── README.md               # Este arquivo
```

## Como Executar

### 1. Obter dependências
```bash
cd flutter_luz_e_fe
flutter pub get
```

### 2. Verificar dispositivos
```bash
flutter devices
```

### 3. Executar no Android
```bash
flutter run
```

Ou pressione `F5` no VS Code com um dispositivo selecionado.

## Build APK para Instalação

### APK Debug (para testes)
```bash
flutter build apk --debug
```
O APK será gerado em: `build/app/outputs/flutter-apk/app-debug.apk`

### APK Release (para distribuição)
```bash
flutter build apk --release
```
O APK será gerado em: `build/app/outputs/flutter-apk/app-release.apk`

### Instalar no Dispositivo
```bash
flutter install
```

Ou copie manualmente o APK para seu dispositivo Android e instale.

## Funcionalidades

- ✅ Tela inicial com navegação por tabs
- ✅ Banner litúrgico com data atualizada
- ✅ Card do Santo do Dia
- ✅ Resumo da Liturgia Diária
- ✅ Botão para Rezar o Terço
- ✅ Citações espirituais
- ✅ Tema escuro Material Design 3

## Próximos Passos

1. Implementar telas completas de:
   - Liturgia detalhada
   - Terço interativo
   - Lista completa de santos
   - Biblioteca de orações

2. Adicionar funcionalidades:
   - Notificações diárias
   - Favoritos
   - Modo offline
   - API integration para conteúdo dinâmico

## Recursos Utilizados

- **Fontes**: EB Garamond, Manrope
- **Cores**: Material Design 3 Dark Theme
- **Ícones**: Material Icons
- **Imagens**: URLs externas (substituir por assets locais em produção)

## Licença

Este projeto é desenvolvido para fins devocionais e educacionais.
