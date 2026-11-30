# Deep Links / App Links — Controle de Bola

Objetivo: compartilhar um **link** (como o YouTube) que:
1. Gera **card com preview** (Open Graph) nas redes sociais
2. Ao tocar, **abre o app** se instalado (Android App Links / iOS Universal Links)
3. Se nao instalado, abre o **site** (`/app` → `/download` / Play Store quando disponivel)

## URLs cobertas

| URL | Uso |
|-----|-----|
| `https://controledebola.com/app` | Convite (share do app) |
| `https://controledebola.com/invite` | Alias → redireciona para `/app` |
| `https://controledebola.com/download` | Pagina de download (tambem pode abrir o app) |

Pacote / Bundle ID: `com.minhapelada.app`

## O que ja esta no codigo (este repo)

- `AndroidManifest.xml`: `intent-filter` com `android:autoVerify="true"` para os paths acima
- `DeepLinkService`: trata cold start + `appUrlOpen` → `/tabs/peladas` ou `/login`
- `AppInviteShareService`: compartilha a landing `https://controledebola.com/app` e inclui no
  texto a ficha publica da Play (`https://play.google.com/store/apps/details?id=com.minhapelada.app`)
  e a App Store. A landing do site permanece em `https://controledebola.com/app`.

## Site (`controledebolasite`)

Publicar e preencher:

1. `public/.well-known/assetlinks.json` — **dois** SHA-256 no mesmo `target`: upload key + **App signing key** da Play (obrigatorio apos primeiro AAB na Play)
2. `public/.well-known/apple-app-site-association` — publicado com appID `3MZPTGQ9GB.com.minhapelada.app`
3. `public/_headers` — Content-Type JSON
4. Pagina `src/pages/app.astro` — landing + intent Android

### Preencher SHA-256 (Android)

| Certificado | Origem | Quem instala |
|-------------|--------|--------------|
| **Upload key** | Keystore local / `print-android-app-link-sha256.ps1` | APK release sideload (`npm run install:android`) |
| **App signing key** | Play Console → **Integridade do app** → certificado de assinatura do app | Teste interno, producao, Play Console “Links diretos” |

URL apos login: [Play app signing / key management](https://play.google.com/console/developers/app/keymanagement)

Sincronizar o JSON no site (repo irmao `controledebolasite`):

```powershell
# Opcao A — parametro
.\scripts\sync-play-assetlinks.ps1 -PlayAppSigningSha256 "COLE_SHA256_DA_PLAY" -PushSite

# Opcao B — arquivo local (gitignored)
Copy-Item android\play-app-signing-sha256.local.txt.example android\play-app-signing-sha256.local.txt
# edite uma linha com o SHA da Play
.\scripts\sync-play-assetlinks.ps1 -PushSite

npm run sync:play-assetlinks -- -PlayAppSigningSha256 "..." -PushSite
```

Upload key (referencia, ja no ar):

```powershell
.\scripts\print-android-app-link-sha256.ps1
```

### Play Console — Links diretos (2026-11)

Sintomas tipicos com app na Play e `assetlinks.json` so com upload key:

- **2 dominios nao verificados:** `controledebola.com`, `www.controledebola.com` — *Falha nas verificacoes do dominio*
- **6 links Web nao funcionando:** `/app`, `/invite`, `/download` × 2 hosts (mesma causa raiz)

O manifesto do app (`autoVerify`) pode estar correto; o fix e **site + deploy Cloudflare**, nao novo AAB.

Checklist pos-fix:

1. `assetlinks.json` publico com **2** fingerprints (validar apex e www).
2. [Statement List Generator / Tester](https://developers.google.com/digital-asset-links/tools/generator) — site + package `com.minhapelada.app`.
3. Play Console → **Links diretos** — aguardar re-scan (minutos a horas).
4. Dispositivo com app **da Play:** `adb shell pm get-app-links com.minhapelada.app` → `verified`.

### iOS — Universal Links (estado em 2026-09-27)

| Item | Status |
|------|--------|
| Team ID `3MZPTGQ9GB` no AASA do site | Publicado |
| Entitlements `applinks:controledebola.com` e `applinks:www.controledebola.com` | Ja em `ios-config/App.entitlements` |
| Copia para `ios/App/App/App.entitlements` no CI | Automatica via `scripts/apply-ios-review-config.js` (workflow `.github/workflows/ios-capacitor-build.yml`) |
| Capability **Associated Domains** no App ID `com.minhapelada.app` | **Pendente (usuario, portal Apple)** |

Passos restantes (fora do repo):

1. developer.apple.com → Certificates, Identifiers & Profiles → Identifiers → `com.minhapelada.app` → marcar **Associated Domains** → Save.
2. Profiles → regenerar o provisioning profile de distribuicao (App Store) desse App ID e atualizar o secret `IOS_DISTRIBUTION_*` correspondente no GitHub.
3. Rodar o workflow iOS e enviar novo build; sem a capability o build falha na assinatura ou os links nao abrem o app.

## Verificacao

### Android

```text
https://controledebola.com/.well-known/assetlinks.json
```

Deve retornar JSON puro (nao HTML).

No dispositivo:

```powershell
adb shell pm get-app-links com.minhapelada.app
```

Status esperado: `verified` para `controledebola.com`.

Teste manual:

```powershell
adb shell am start -a android.intent.action.VIEW -d "https://controledebola.com/app"
```

### iOS

```text
https://controledebola.com/.well-known/apple-app-site-association
```

JSON puro + Associated Domains no app.

### WhatsApp / redes

Compartilhar `https://controledebola.com/app` e confirmar o card (titulo/imagem OG). O toque no card abre o app ou o site.

## Limitacoes

- Sem Play Store publicada, quem nao tem o APK cai em `/download` (“Em breve”).
- Universal Links iOS so funcionam apos habilitar Associated Domains no App ID, regenerar o profile e publicar novo build.
- A verificacao Android pode levar minutos apos publicar `assetlinks.json`; reinstalacao do app ajuda.
- O WhatsApp ainda pode mostrar a URL como texto editavel; o **card clicavel** e o comportamento tipo YouTube.
