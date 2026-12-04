# Aquisição e engajamento — Controle de Bola

Matriz de ações para crescer a base de usuários (produção), combinando **app**, **site** e **lojas**.

## Já implementado no app

| Recurso | Onde |
|---------|------|
| Convite com landing | `AppInviteShareService` → `https://controledebola.com/app` |
| Deep links / App Links | `DeepLinkService`, `docs/DEEP-LINKS-APP-LINKS.md` |
| UTM no convite | `formatAppInviteShareText({ src: 'invite' })` — frase com pelada, rachão e society + `#ControleDeBolaApp` |
| UTM pós-evento | Detalhe do evento encerrado → **Chame a galera** (`utm_source=event`) |
| Card do mural | Link `utm_source=mural` na imagem e no texto (`MuralShareService`) |
| Avaliação na loja | `StoreReviewPromptService` — diálogo oficial, sem prêmio, intervalo de 120 dias |
| Textos para colar | [`ASO-E-CONTEUDO-DIVULGACAO.md`](ASO-E-CONTEUDO-DIVULGACAO.md) |
| Atribuição cadastro | `signupSource` / utm em `_User` via `registerUser` + `SignupAttributionService` |
| KPI semanal | [`GROWTH-KPI-WEEKLY.md`](GROWTH-KPI-WEEKLY.md) + Cloud `getGrowthSignupStats` |

## Fase 30 dias (baixo custo dev)

1. **Nicole — Play Console e App Store Connect:** colar os textos de [`ASO-E-CONTEUDO-DIVULGACAO.md`](ASO-E-CONTEUDO-DIVULGACAO.md) (subtítulo, palavras-chave, descrições) e usar screenshots reais de pelada e do mural.
2. **Site (`controledebolasite`):** OG image em `/app`, página `/download` com links Play + App Store.
3. **App:** CTA pós-evento “Chame a galera” (share com UTM `src=event`) — **implementado** em `event-detail`.
4. **Teste interno → aberto:** **Feito.** A busca “Controle de Bola” na Google Play mostra o app (30/11/2026). `APP_INSTALL_ANDROID_URL` = `https://play.google.com/store/apps/details?id=com.minhapelada.app`.

## Fase 90 dias

| Canal | Ação | Dono |
|-------|------|------|
| Google Play | Custom store listing / A-B de ícone | Nicole |
| Google Ads UAC | Landing `controledebola.com/app?utm_source=google` | Marketing |
| App Store | Custom Product Pages, otimização de metadados | Nicole |
| SEO local | Posts “organizar pelada em [cidade]” | Site |
| Influenciadores | Bilhetes TestFlight / código Play | Nicole |

## Opcional (produto)

- ~~Campo `signupSource`~~ **Feito:** Cloud `04-auth-signup.js` + deep link (`SignupAttributionService`).
- Cloudflare Web Analytics no site (`PUBLIC_CF_WEB_ANALYTICS_TOKEN`) — ver `controledebolasite` BaseLayout.
- Firebase / GA4 no app (instalação, cadastro, 1ª pelada) — opcional futuro.

## Métricas de sucesso

- Instalações/semana (Play Console + App Store Connect)
- Cadastros completos (`profile-setup` concluído)
- Convites enviados (`src=invite` na landing)
- Retenção D7 (usuários que voltam após 1ª pelada)
