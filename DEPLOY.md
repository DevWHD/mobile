# Guia de Deploy - Vianna Móveis

## Pré-requisitos

1. **Node.js** v16+ instalado
2. **Expo CLI**: `npm install -g eas-cli`
3. **Conta Expo**: https://expo.dev/signup
4. **Conta Apple** (para iOS) e **Google Play** (para Android)

## Preparação Inicial

### 1. Configure as variáveis de ambiente

```bash
# Copie o arquivo de exemplo
cp .env.example .env.production

# Edite com suas credenciais
# EXPO_PUBLIC_API_URL=https://sua-api-real.com
```

### 2. Faça login no Expo

```bash
eas login
# Insira suas credenciais Expo
```

### 3. Configure seu projeto

```bash
eas build:configure
# Siga as instruções interativas
```

## Deploy no Android

### Opção 1: Build APK (Teste rápido)
```bash
eas build --platform android --profile preview
```

### Opção 2: Google Play Store (Produção)
```bash
eas build --platform android --profile production
eas submit --platform android --latest
```

### Pré-requisitos Google Play:
- App ID: `com.viannamoveis.app`
- Keystore assinado
- Conta Google Play ativa

## Deploy no iOS

### Opção 1: Build Simulator (Teste)
```bash
eas build --platform ios --profile preview
```

### Opção 2: App Store (Produção)
```bash
eas build --platform ios --profile production
eas submit --platform ios --latest
```

### Pré-requisitos Apple:
- Apple Developer Account ($99/ano)
- Certificate e Provisioning Profile
- Bundle ID: `com.viannamoveis.app`

## Deploy Web (Alternativo)

Se quiser também uma versão web:

```bash
npm run web
# ou com build
expo export --platform web
```

## Variáveis de Ambiente Produção

Configure no seu painel Expo:

- `EXPO_PUBLIC_API_URL`: URL da sua API de produção
- Exemplo: `https://api.viannamoveis.com`

## Checklist Final

- [ ] Variáveis de ambiente configuradas
- [ ] Login Expo funcionando (`eas login`)
- [ ] Projeto configurado (`eas build:configure`)
- [ ] versão em `app.json` incrementada
- [ ] Todos os testes passando
- [ ] Git committed e pushed
- [ ] Certificados/assinaturas configuradas

## Monitoramento pós-deploy

Após fazer push para as stores:
1. Monitore downloads e crashes no Expo Dashboard
2. Ajuste `EXPO_PUBLIC_API_URL` se necessário redirecioná-la
3. Mantenha versões antigas por compatibilidade

## Dúvidas?

Consulte a documentação oficial:
- EAS: https://docs.expo.dev/build/introduction/
- Expo: https://docs.expo.dev/
