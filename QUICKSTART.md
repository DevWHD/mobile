# 🚀 GUIA RÁPIDO DE DEPLOYMENT

## 1️⃣ Preparação Inicial (1 vez só)

```bash
# Instalar EAS CLI globalmente
npm install -g eas-cli

# Fazer login (abrir navegador)
eas login

# Configurar o projeto
eas build:configure
```

## 2️⃣ Deploy Preview (Para testes)

### Android
```bash
eas build --platform android --profile preview
```

### iOS  
```bash
eas build --platform ios --profile preview
```

## 3️⃣ Deploy Produção (App Stores)

### Google Play Store (Android)
```bash
eas build --platform android --profile production
eas submit --platform android --latest
```

### Apple App Store (iOS)
```bash
eas build --platform ios --profile production
eas submit --platform ios --latest
```

## ⚙️ Configurar Antes do Deploy

1. **Teste local**:
   ```bash
   npm start
   # Pressione 'a' para Android ou 'i' para iOS
   ```

2. **Atualize versão em `app.json`**:
   ```json
   "version": "1.0.1"
   ```

3. **Configure a API correta em `.env.production`**:
   ```
   EXPO_PUBLIC_API_URL=https://sua-api-real.com
   ```

4. **Commit todas as mudanças**:
   ```bash
   git add .
   git commit -m "Prepare for production deployment"
   git push
   ```

## 🔐 Obtendo Token Expo

1. Vá para: https://expo.dev/settings/tokens
2. Clique em "Create token"
3. Copie o token
4. Configure em `.env.production`:
   ```
   EXPO_TOKEN=seu_token_aqui
   ```

## 📊 Monitorar Build

Durante o build, você pode ver:
- Status em: https://expo.dev/builds
- Logs completos: `eas build --latest --logs`

## ❌ Solução de Problemas

### Build falha com "token inválido"
```bash
rm ~/.expo/state.json  # Limpar cache
eas login               # Fazer login novamente
```

### Erro de certificado (iOS)
- Verificar se a conta Apple Developer está ativa
- Renovar certificates em: https://developer.apple.com

### APK muito grande
- Verifique assets em `assets/`
- Remove imagens desnecessárias

---

**Dúvidas?** Veja [DEPLOY.md](DEPLOY.md) para guia completo!
