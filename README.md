# bush-Francis

Aplicativo de apoio à avaliação clínica com a Escala de Avaliação de Catatonia de Bush–Francis.

## Executar

Abra `index.html` em um navegador moderno ou sirva a pasta localmente:

```bash
python -m http.server 8000
```

Depois, acesse `http://localhost:8000`.

## Android

O aplicativo é empacotado com Capacitor. Para sincronizar os arquivos web com o projeto Android:

```bash
npm run android:sync
```

Para gerar o APK de release (requer Android SDK):

```bash
npm run android:release
```

O build gera um APK não assinado em `android/app/build/outputs/apk/release/`. A pasta `release/` contém:

- `Bush-Francis-1.0.0-sideload.apk`: cópia assinada com a chave Android de desenvolvimento local, pronta para instalação direta em testes
- `Bush-Francis-1.0.0-unsigned.apk`: artefato de release para assinatura com uma chave própria e publicação

Para publicação na Play Store, configure uma chave de release exclusiva antes da assinatura. A chave de desenvolvimento não deve ser usada em produção.

## Funcionalidades

- 23 itens de gravidade e 14 itens de rastreamento
- cálculo automático dos escores
- identificação do paciente, data, hora e examinador
- salvamento automático local no navegador
- visualização para impressão ou PDF
- apêndice com o exame padronizado

Os dados permanecem apenas no navegador do dispositivo. A aplicação não substitui avaliação profissional nem fornece diagnóstico.

## Testes

```bash
npm test
```
