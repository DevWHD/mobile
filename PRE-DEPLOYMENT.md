# ✅ CHECKLIST PRÉ-DEPLOYMENT

## ✅ Configurações Realizadas

- [x] `.env.example` - Variáveis de ambiente documentadas
- [x] `.env.local` - Configurado para desenvolvimento
- [x] `.env.production` - Pronto para produção
- [x] `eas.json` - Configuração EAS (Expo Application Services)
- [x] `.gitignore` - Arquivos sensíveis ignorados
- [x] `package.json` - Scripts de build adicionados
- [x] `app.json` - Metadados aumentados
- [x] `DEPLOY.md` - Guia completo de deployment
- [x] `QUICKSTART.md` - Guia rápido

## 📋 Antes de fazer deploy

### 1. Configurar Credenciais
- [ ] Criar conta em https://expo.dev
- [ ] Gerar token em https://expo.dev/settings/tokens
- [ ] Adicionar token a `.env.production` e pipeline CI/CD

### 2. Preparar Plataformas

**Android:**
- [ ] App ID: `com.viannamoveis.app`
- [ ] Criar/entrar em Google Play Console
- [ ] Gerar assinatura

**iOS:**
- [ ] Bundle ID: `com.viannamoveis.app`
- [ ] Inscrição Apple Developer Account ($99/ano)
- [ ] Gerar certificados

### 3. Testar Localmente
```bash
npm install              # Instalar dependências
npm start               # Rodar em desenvolvimento
# Pressione 'a' para Android ou 'i' para iOS
```

### 4. Build Preview (Sem submeter às stores)
```bash
npm run build:preview
```

### 5. Deploy Produção
```bash
# Android
npm run build:android
npm run submit:android

# iOS
npm run build:ios
npm run submit:ios
```

## 🔗 Links Importantes

- **Expo Docs**: https://docs.expo.dev
- **EAS Build**: https://docs.expo.dev/build/introduction/
- **Google Play**: https://play.google.com/console
- **Apple App Store**: https://appstoreconnect.apple.com
- **Expo Dashboard**: https://expo.dev/projects

## 📞 Suporte

Caso tenha dúvidas:
1. Leia [QUICKSTART.md](QUICKSTART.md) para começar rápido
2. Consulte [DEPLOY.md](DEPLOY.md) para guia detalhado
3. Visite documentação oficial Expo

---

**Status**: ✅ Projeto preparado para deployment!
