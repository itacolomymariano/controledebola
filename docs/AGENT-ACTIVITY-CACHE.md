# Cache de Atividades dos Agents — Controle de Bola App

Documento vivo para acelerar intervencoes futuras. Complementa `AGENTS.md` e `docs/GUIA-CICLO-DE-VIDA-E-ARQUITETURA.md` — nao os substitui.

**Ultima atualizacao:** 2026-12-18 (YouTube @ControleDeBolaApp + site)

### 2026-12-18 — YouTube marca, site e app Sobre

- URL canônica nas redes: `https://www.youtube.com/@ControleDeBolaApp` em `controledebolasite/src/config/social.ts` (rodapé, `/sobre`, CTA na home) e `minhapelada/src/app/core/config/social-links.config.ts` (tela **Sobre** → Redes sociais, ícone `logo-youtube`).
- Site: deploy `controledebolasite` **master** `f06d72a` (marketing, CTA YouTube, rodapé/`/sobre`). Cloudflare Pages — conferir propagação se a home ainda não mostrar “Veja o app”.
- App: commit `2b41ac3` — YouTube em **Sobre** (push `main` quando aprovado).
- Canal marca: `@ControleDeBolaApp` (`UC00RgoiN6TnMUnN-qRGEa_Q`). Perfil publicado (2026-12-18): nome **Controle de Bola**, descrição ASO + link `https://controledebola.com/app`, link fixo **Baixar o app**, ícone `ic_launcher` 192×192.
- Short: upload Studio de `yt-organizar-pelada.mp4` (685 KB; narrado 1,5 MB deu erro de player). Título/descrição preenchidos; **não é conteúdo para crianças**; envio concluído — processamento/verificação de direitos ~10 min; rascunho **Salvar** clicado. Conferir **Conteúdo → Shorts** e **Publicar** quando processamento terminar (ou republicar narrado manualmente).

### 2026-12-17 — YouTube, Short de organizar a pelada

- Conta autorizada: **Itacolomy Mariano**. Studio `UCgCVVDZsdL0Q5OinG57dFmQ`. Sem canal novo e sem sair da conta.
- Um Short público, 21 s, vertical, sem narração e sem anúncio: https://www.youtube.com/shorts/CaGK0DSYgAU
- Título: `Como organizar a pelada no Controle de Bola`. Marcado como não destinado a crianças. Sem agendamento.
- A tela veio da gravação do Samsung (ferramentas do evento: participantes, súmula, votação, mural, fotos). Sem lista de nomes, sem PIX e sem idade. Cartões de abertura e de fechamento com `https://controledebola.com/app` e “App Store e Google Play”.
- O Studio avisou que o link externo só fica clicável depois de uma verificação única do canal. O endereço está na descrição.
- Arquivo local: `.tmp/play-shots/yt-organizar-pelada.mp4`. Sem commit.

### 2026-12-17 — Facebook Controle de Bola, post e foto de perfil

- Sessão do Chrome é a dona do perfil `https://www.facebook.com/profile.php?id=100070129624382` (nome Controle de Bola, categoria esportes e lazer). Sem Página nova, sem anúncio, sem story.
- Feed: 1 post público, `https://www.facebook.com/permalink.php?story_fbid=pfbid021rNtpe9S3bJnT2D8o5Pu4QLnJVby7kNebh69Cwu82rrzeNvDovW8Uiw5htKvb6GTI&id=100070129624382`. Imagem `.tmp/play-shots/ig-03-ferramentas.png`. Texto de pelada/rachão/society com o link clicável `https://controledebola.com/app`. Story desativado, turbinar desligado, “Ligar agora” recusado.
- Foto do perfil trocada: saiu o recorte só da chuteira; entrou o ícone quadrado do app (chuteira e bola com “Controle de Bola”), público, sem foto temporária.
- Bio “Sobre você” continua vazia. O editor abriu sem senha, mas o texto não foi salvo. Sem commit.

### 2026-12-17 — Instagram @controledebolaapp, post publicado

- Sessão do Chrome é a dona de `@controledebolaapp` (botões “Editar perfil” e “Ver Itens Arquivados”). Nome da conta continua “Controle de Bola App”.
- Bio no texto: `Organize pelada, rachão e society.` e `https://controledebola.com/app`. O campo de site do Instagram só edita no celular; o link ficou na bio.
- Feed: 1 post, `https://www.instagram.com/p/DhEU_C_AFp1/`. Imagem `.tmp/play-shots/ig-03-ferramentas.png` (play-03 sem a barra de status, corte Original). Legenda de pelada/rachão/society, com o link da bio. Sem Reel, sem Stories, sem os outros seis posts.
- Doc da legenda: `docs/ASO-E-CONTEUDO-DIVULGACAO.md`. Sem commit.

### 2026-12-17 — App Store 1.0.19, sem versão nova

- Texto promocional salvo na versão 1.0.19 (447), Português (Brasil), e confirmado depois de recarregar a página: `Organize pelada, rachão e society. Confirme quem vai, monte os times, controle o caixa e celebre o craque no mural. Sem a bagunça do WhatsApp.` (142/170). Não indexa a busca.
- Subtítulo **não** mudou. Em Informações do app, `input#subtitle` está `disabled: true`. Continua `Rede Social do Futebol Amador`. Alvo da próxima versão: `Pelada, rachão e society`. Palavras-chave da próxima versão (não colar na 1.0.19): `peladas,rachao,racha,fut7,futsal,várzea,baba,mensalidade,caixa,sorteio,juiz,amador,árbitro,presença`.
- Sem IPA, sem 1.0.20, sem análise. Nome segue Controle de Bola. Doc: `docs/ASO-E-CONTEUDO-DIVULGACAO.md`.

### 2026-12-17 — Ficha Play “Pelada rachão society” (rascunho)

- Play Console, listagem personalizada **não publicada**. Nome interno `Pelada rachão society` (o nome público `Controle de Bola` já existe em outra ficha). Nome na loja: **Controle de Bola**. País Brasil, 43 palavras-chave de pelada/rachão/society. Lançamento 50%, sem data de término.
- Texto: breve `Rede social do futebol amador. Organize pelada, rachão e society.` Descrição completa do `docs/ASO-E-CONTEUDO-DIVULGACAO.md`.
- Gráficos: 3 capturas 1080×1920 do aparelho (quem vai, peladas, ferramentas), ícone `icone.png` 512×512 da biblioteca, recurso gráfico 1024×500 igual ao da ficha publicada (a biblioteca não listava esse arquivo no filtro 1024×500; reenvio em PNG sem alfa). Sem YouTube. Sem capturas dobráveis.
- Enviada para revisão em 17 de dez. de 2026: idioma pt-BR (nome Controle de Bola) e público-alvo de 0% para 50%. Play: “Alterações em análise”. Publicação gerenciada desativada; a Google ainda analisa (pode levar dias).

### 2026-12-14 — Release lojas 1.0.19

- **Play:** AAB assinado `versionCode` **446** / `2026.12.14.0446`, pacote `com.minhapelada.app`. Copia em `releases/app-release-2026.12.14.0446.aab` (gitignored). Gradle `signReleaseBundle` OK.
- **Apple:** marketing **1.0.19** (trilha **1.0.18** fechada). Repo **446** → workflow `release-ipa` gera compilação **447**. Link no [IOS-APP-STORE-VERSION-SEQUENCE.md](IOS-APP-STORE-VERSION-SEQUENCE.md).
- **Aviso 90725:** IPA ainda no iOS 26 SDK (`macos-26`). Exigência do iOS 27 SDK só em abril de 2027.
- **Cloud:** este release inclui `cloud/main.js` (mapa do mural). Publicar no Back4App à parte; o AAB/IPA não faz esse deploy.
- **Arquivos:** `package.json`, `.app-release-state.json`, `android/app/build.gradle`, `app-release.ts`, mais o trabalho pendente desde 1.0.18.

### 2026-12-11 — Exclusão: olho da senha visível

- O botão injetado no `ion-alert` não aparecia no aparelho. A confirmação da senha (menu, Perfil e Meus dados) agora é um diálogo do app, com `ion-input` e o mesmo olho do login.
- **Arquivos:** `password-prompt-modal`, `password-prompt.service`, menu, Perfil, Meus dados. Sem Cloud.

### 2026-12-10 — Exclusão no menu: olho da senha

- O alerta de senha da exclusão (menu, Perfil e Meus dados) já chamava `attachPasswordToggleToAlert`, mas o campo do Ionic tem `width: 100%` e empurrava o botão para fora do cartão.
- O botão agora fica na mesma linha do campo, com ícone próprio. Sem Cloud.

### 2026-12-10 — Cadastro: verificação expirada

- O desafio anti-bot vale 10 minutos desde a abertura de Criar conta. Demorar na foto (ou em outro passo) fazia o passo 6 falhar com "Verificacao de cadastro expirada" e só saía limpando os dados do app.
- Ao entrar na verificação com desafio da nuvem com mais de 8 minutos, ou nesse erro (e em "ja utilizada"), o app pede outro desafio, limpa só a resposta e mantém senha, foto e rascunho. Sem Cloud.
- **Arquivos:** `register.page.ts`, i18n `register.captchaExpired`, guia (Cadastro anti-bot).

### 2026-12-09 — Exclusão: mostrar senha; nascimento em uma linha

- Confirmação de exclusão (menu, Perfil, Meus dados): botão de olho no campo senha do alerta, via `password-alert-toggle.util.ts`. Reusa `login.showPassword` / `login.hidePassword`.
- `app-birth-date-picker`: Dia, Mês e Ano na mesma linha. O mês é o número 1–12. Vale para cadastro, Meus dados, pelada, time e lendas. Sem `type="date"`. Sem Cloud.

### 2026-12-08 — Exclusão de conta: cartão da senha permanecia

- O alerta "Confirme com a senha" ficava aberto de propósito até a senha ser aceita. Depois do sucesso, o aviso de conta excluída abria por cima e o cartão da senha continuava na tela.
- O cartão agora fecha antes desse aviso. Menu, Perfil e Meus dados. Sem Cloud.

### 2026-12-08 — Cadastro: sugestão de endereço em loop

- Cada letra regravava o campo (spinner dentro do item + `emitValue` na digitação) e a busca recomeçava. A lista não parava.
- A consulta agora espera o texto estabilizar, não altera o que está digitado e o indicador ficou fora do campo. Sem Cloud.

### 2026-12-08 — Cadastro: busca antiga apagava o endereço escolhido

- Depois do toque na sugestão, a busca da digitação anterior ainda concluía e zerava latitude/longitude. Criar conta via o endereço incompleto.
- A busca atrasada agora é ignorada se o texto já mudou. O endereço completo confirmado fica guardado até o envio.
- Sem Cloud.

### 2026-12-08 — Cadastro: endereço da lista se perdia

- A etapa de endereço sai da tela ao continuar. A seleção só era gravada no formulário interno, depois de consultas lentas. Criar conta lia o valor antigo e pedia para selecionar de novo.
- A sugestão agora é gravada na hora. CEP faltante vem do ViaCEP. A busca de ruas dispara Photon e Nominatim juntos e cancela a digitação anterior.
- Mensagem: "Ele é usado" (acento) em `auth.service`. Sem Cloud.

### 2026-12-08 — Menu sanduíche: Excluir conta

### 2026-12-08 — Menu sanduíche: Excluir conta

- A exclusão permanente já existia em Perfil e Meus dados (`deleteMyAccount`). O menu não tinha a opção.
- **Menu** (logado), acima de Sair: **Excluir conta**. Mesma confirmação e senha. Sem Cloud novo.
- **Arquivos:** `app.component`, guia e `APP-STORE-REVIEW.md`.

### 2026-12-08 — Primeiro acesso: cinco perfis e Outros

- **Depois do desafio:** `/profile-setup` abre com atleta, árbitro (rótulo só neste cartão), treinador, preparador físico, scout e **Outros…**. O toque no card entra no wizard daquele perfil (`selectRole` → `continueFromPick`). Outros lista o restante (`PROFILE_SETUP_OTHER_ROLES`) e Voltar volta aos cinco.
- **Arquivos:** `profile-role.model.ts`, `profile-setup`, `app-storage` (`pickList` no rascunho), i18n pt/en/es. Sem Cloud.
- **Teste:** `profile-setup.page.spec.ts` (lista inicial, Outros, volta do torcedor, rascunho).

### 2026-12-07 — Nascimento no wizard: mês e ano inteiros

- **Onde:** `birth-date-picker` no cadastro (passo “Onde você joga”). As três colunas iguais cortavam o valor do `ion-select`.
- **Layout:** dia e ano na primeira linha; mês na linha de baixo, largura inteira. O texto selecionado não usa mais reticências.
- **Sem Cloud.** Vale também em Meus dados, pelada, time e lendas, que usam o mesmo componente.

### 2026-12-07 — Wizard curto no primeiro acesso

- **Onboarding:** só boas-vindas e apresentação; o passo “como você participa” saiu. Continuar abre o cadastro. Voltar do primeiro passo do cadastro volta à apresentação se o onboarding ainda não foi concluído.
- **Depois do desafio:** `/profile-setup` lista os 13 perfis e segue só o wizard daquele perfil. Ao salvar, pergunta organizador de pelada, dono de time ou não (`/pelada-create`, `/team/form?new=1` ou `/tabs/peladas`). O tour longo não abre sozinho (`setWizardTourDismissed`). Menu **Usar o Wizard** permanece.
- **Valores do atleta:** “Quanto você cobra…” quebra em duas linhas no DOM claro (`athlete-profile-fields`), pt/en/es.
- **Arquivos:** `onboarding`, `register`, `splash`, `post-auth-navigation`, `profile-setup`, `app-storage`, `athlete-profile-fields`, i18n. Sem Cloud.
- **Teste:** `profile-setup.page.spec.ts` (fases pick, atleta, organizador).

### 2026-12-06 — Splash e mural da pelada

- **Splash:** faixa, ondas, bola e fundo da Home (`splash.page`).
- **Promessa:** card do evento playful sai junto com o Master (`mural-highlights-panel`, `scope === 'event'`).
- **Gols (scout):** hub com Voltar em `mural-explore-curiosities`.
- **Mapa de atletas:** pelada/evento usa participantes confirmados (perfil de atleta, papel ou fallback da localização), cidade mesmo sem UF. Publicar `cloud/main.js`.
- **Drill-down:** cidade e bairro listam imagem, apelido, posição e idade (`getMuralParticipantLocationStats.members`).
- **pt-BR:** acentuação de textos visíveis. Códigos (`socio`, `usuarios`, passos de wizard) permanecem sem acento.

### 2026-12-03 — Release lojas 1.0.18

- **Play:** AAB assinado `versionCode` **425** / `2026.12.03.0425`, pacote `com.minhapelada.app`. Copia em `releases/app-release-2026.12.03.0425.aab` (gitignored). Gradle `signReleaseBundle` OK.
- **Apple:** marketing **1.0.18** (trilha **1.0.17** fechada). Repo **425** → workflow `release-ipa` gera compilação **426**. Link no [IOS-APP-STORE-VERSION-SEQUENCE.md](IOS-APP-STORE-VERSION-SEQUENCE.md).
- **Cloud:** este release inclui `cloud/main.js` novo (fotos, denúncia, eventos). Publicar no Back4App à parte; o AAB/IPA não faz esse deploy.
- **Arquivos:** `package.json`, `.app-release-state.json`, `android/app/build.gradle`, `app-release.ts`.

### 2026-12-03 — Fila de denúncias

- **Quem:** `_User.platformModerator`, só Master Key no Back4App. Não é papel do cadastro.
- **Alerta:** `reportPhotoPost` grava `ContentReport` e avisa os moderadores por push e caixa, sem a imagem. Rota `/moderation`.
- **Tela:** ver a foto, apagar, manter ou restringir quem publicou (`restricted` + sem foto/comentário novo).
- **Deploy:** publicar `cloud/main.js` e marcar `platformModerator` nas contas escolhidas.
- **Arquivos:** `21-content-discipline.js`, `04-auth-signup.js`, `20-photo-posts.js`, `moderation-queue`, menu.

### 2026-12-03 — Reações, comentário e denúncia nas fotos

- **Onde:** `app-photo-gallery` em time lenda, atleta lenda, time em atividade, momentos do atleta e mural do evento. Cartão em uma coluna.
- **Cloud:** `setPhotoReaction` em qualquer galeria; `addPhotoComment` / `deletePhotoComment`; `listPhotoPosts` omite foto já denunciada pelo usuário. Evento continua exigindo confirmação. CLP de `PhotoComment` em `configurePhotoPostClassPermissions`.
- **Denúncia:** alerta explica e pede confirmação antes de `reportPhotoPost`.
- **Deploy:** publicar `cloud/main.js` e rodar de novo `configurePhotoPostClassPermissions`.
- **Arquivos:** `20-photo-posts.js`, `21-content-discipline.js`, `photo-gallery`, `photo-post.service`.

### 2026-12-02 — Abas de Times e fichas coloridas

- **Abas:** `peladas.teamKindLegend` virou Lendas / Legends / Leyendas. `.directory-segment` em `home-directory.page.scss` e `search.page.scss` usa fonte 0.68rem, sem caixa alta, para os três títulos caberem no celular.
- **Fichas:** `legend-team-view`, `legend-athlete-view` e `team-profile` usam `cb-playful-ion-content`, `app-playful-page` e `app-playful-card` (tons times, peladas, users; confrontos no desempenho do time em atividade). Formulários não mudaram.
- **Sem Cloud.**

### 2026-12-02 — Restrito, recorrencia, cancelar, prorrogar, reacoes

- **Restrito:** `Pelada.restricted` (config da pelada; lista publica esconde de quem nao e admin/socio ativo) e `_User.restricted` (Meus dados; busca, diretorio e perfil publico). Mural escopo `app` ignora esses resultados e eventos `cancelledAt`. Murais da pelada e do evento seguem iguais.
- **Eventos:** `createPeladaEventSeries`, `deleteFutureRecurringPeladaEvents`, `cancelPeladaEvent`, `reschedulePeladaEvent` em `09-events-registrations.js`. Push e `AppMessage` de cancelar/prorrogar continuam no `afterSave` de `03-push-notifications.js`. Exclusao da serie avisa confirmados antes de apagar.
- **Fotos:** `setPhotoReaction` e barra no mural do evento (`#event-photos`); atalho na ficha para quem esta confirmado. CLP: `configurePhotoPostClassPermissions` (inclui `PhotoReaction`).
- **Deploy:** `npm run build:cloud` e publicar `cloud/main.js`. REST `configurePhotoPostClassPermissions`.
- **Arquivos:** `10-pelada.js`, `07-mural.js`, `11-profiles-search.js`, `02-core.js`, `09-events-registrations.js`, `17-team-match-stats.js`, `20-photo-posts.js`, event-create/event-detail, account-edit, pelada-detail.

### 2026-11-30 — Apelido unico por participante no evento

- **Regra:** o mesmo usuario pode ter outra inscricao no mesmo evento (pelada ou confronto) com papel diferente e o mesmo apelido. A critica de apelido vale para outro usuario ou participante anonimo. O mesmo papel continua bloqueado.
- **Cloud:** `assertEventRegistrationApelidoAndRole` no `beforeSave` de `EventRegistration` (`09-events-registrations.js`, chamado em `10-pelada.js`). Convite suplementar, convocacao e pedido/aceite de confronto so olham o papel pedido.
- **App:** `registration.service`, formulario de inscricao, aceite de convite e ficha do evento (portas pelo papel, CTA enquanto houver papel livre, cancelar pede o papel se houver mais de um).
- **Deploy:** `npm run build:cloud` gerado; publicar `cloud/main.js` no Back4App.
- **Fora:** listas, mural, voto e portaria que fazem `user + event` com `.first()` sem papel.

### 2026-11-30 — Wizard: time inativo e atleta lenda

- **Onde:** tour de primeiro uso, depois do perfil de atleta e antes de pelada/time ativo (`wizard-tour.model.ts`, `wizard-tour.service.ts`).
- **Fluxo:** dono/presidente ou ex-atleta abre o hub `/legends?wizard=legendTeam`. Nome exato → pedido de elenco. Sem termo exato → cadastro com vínculo pré-preenchido. Não nas duas → `/legends/athlete/new`. Flag `wizard_tour_legend_prompt_done` por usuário.
- **Sem Cloud nova.** Presidência de time já cadastrado continua sendo pedido de participação, não transferência.
- **Pendente:** smoke no primeiro acesso (Sim/Não, busca com parecido e com nome exato).

### 2026-11-30 — Play pública na busca: aviso de análise removido

- **Evidência:** busca “controle de bola” na Google Play mostra o app logo após os patrocinados, com “Instalado”.
- **Site:** `download.astro`, guia `01-primeiros-passos.mdx` e `docs/GUIA-PRATICO-APP.md` passam a dizer que Android e iPhone instalam nas lojas.
- **Doc:** [`ASO-E-CONTEUDO-DIVULGACAO.md`](ASO-E-CONTEUDO-DIVULGACAO.md) — mensagem de grupo e post de lançamento sem “em análise”.
- **Pendente humano:** publicar `controledebolasite`; colar ASO nas lojas; postar o lançamento.

### 2026-11-30 — Divulgação: texto de busca, link no mural, avaliação sem prêmio

- **App:** legenda do convite com pelada/rachão/society e `#ControleDeBolaApp` (i18n). Card do mural leva a `/app?utm_source=mural`. `StoreReviewPromptService` pede nota pelo plugin oficial, intervalo 120 dias, sem recompensa. Plugin `@capacitor-community/in-app-review` já entrou no `cap sync android`; o iOS recebe no próximo build do workflow.
- **Site:** home com botão “Baixar o app”; meta e `/app` com as palavras de busca; download e guia sem passo de APK; página de Recife cita rachão e society. O aviso de análise saiu na entrada acima.
- **Doc:** [`ASO-E-CONTEUDO-DIVULGACAO.md`](ASO-E-CONTEUDO-DIVULGACAO.md) — textos de loja, posts e mensagem de grupo.
- **Pendente humano:** colar ASO nas lojas; publicar o site; postar no Instagram.

### 2026-11-30 — Play pública + Instagram

- **App:** `APP_INSTALL_ANDROID_URL` = ficha pública `https://play.google.com/store/apps/details?id=com.minhapelada.app`. Instagram em `social-links.config.ts` (Sobre já lista `SOCIAL_LINKS` com ion-icon).
- **Site:** alteração paralela em `controledebolasite` (stores, download, /app, guia, rodapé e /sobre).
- **Convite:** imagem de “Convidar amigos” deixa de pedir e-mail de teste interno; aponta Google Play e App Store públicas.
- **Site:** `005fac2` na `master` de `controledebolasite` (push feito; Cloudflare publica pelo workflow). O app já instalado só recebe o link e a imagem novos no próximo build.

### 2026-11-29 — Play Producao: AAB 418 em analise + 3 acoes recomendadas

- **Contexto:** Google liberou conta; versao **418** (`2026.11.25.0418`) promovida a **Producao**; app Console ainda mostra **Em analise** (web alinhado).
- **Acoes recomendadas Play (nao bloqueio tipico):** edge-to-edge SDK 36; APIs barra em Capacitor/camera/Material; R8 sem `shrinkResources` + AGP 8.13 (nao 9).
- **Decisao:** monitorar only — sem AAB novo nem codigo enquanto 418 em analise; repo local pode estar `versionCode` > 418.
- **Runbook humano:** [`docs/PLAY-PRODUCTION-418-RUNBOOK.md`](PLAY-PRODUCTION-418-RUNBOOK.md) (monitor, smoke pos-go-live, rejeicao, roadmap Android).
- **Pendente humano:** status Producao no Console; smoke loja apos aprovacao; captura `p23-home-portas` se Android 15+.
- **Pendente eng (pos-go-live autorizado):** shrinkResources → bumps Capacitor → system-bars/edge-to-edge → AGP 9.

### 2026-11-27 — Votacao/mural Atleta mais habilidoso + moderacao fase 1

- **Cloud:** `skilled_athlete` em `07-mural.js` (cédula, rankings, confidence Top 10); `21-content-discipline.js` (`assertTextDiscipline`, `reportPhotoPost`, moderação conta nova em `PhotoPost`); hooks em `20-photo-posts.js`, `02b-contact-messages.js`.
- **UI:** votação evento (`skillVoteScores`), highlights + Top 10 nos 3 murais, Sobre (crédito Ita), user-bar Home (ampliar/alterar foto), denúncia em `photo-gallery`.
- **Docs:** `PHOTO-REACTIONS-SOCIAL-DESIGN.md`, `CONTENT-MODERATION-FASE1.md`.
- **Deploy:** `npm run build:cloud` gerado; publicar `cloud/main.js` + REST `configureContentReportClassPermissions`.

**Ultima atualizacao:** 2026-11-25 (i18n troca instantânea menu)

### 2026-11-25 — i18n: troca instantânea pelo menu (LocaleRefreshDirective)

- **Causa:** filhos `OnPush` sem `locale$` não re-renderizavam; rodapé/menu OK, conteúdo da aba stale.
- **Infra:** `LocaleRefreshDirective` (`hostDirectives`) + export `SharedModule`; precache 3 JSON em `I18nService.dictCache`; menu `await applyAppLocale`.
- **TS:** `events.page` remapeia badges/datas; `home-directory` `formatAppDateTime` + `refreshMatchWhenLabels`; `search` `markForCheck` após filtros.
- **Lote:** 41 componentes/páginas OnPush gap; `AGENTS.md` atualizado; `i18n.service.spec.ts` (+1 caso cache); build + 4 testes OK.
- **Smoke:** item 2 `I18N-SMOKE-XAIANA.md` (EN→ES→PT sem trocar aba).

### 2026-11-25 — Mural onda 3: varredura cartões coloridos

- **UI:** `app-playful-card` em participant-stats, performance-analytics (4 painéis), explore (mapa UF/cidade/bairro + `cardTone` por índice), location-top drilldown; `mural-app-feed` sem guard `tab===geral` (Top atletas, Apoio/árbitros, palpites, confrontos, Top 10 peladas nested); Master `confrontos`; acordeão Explorar pelada alinhado ao app.
- **SCSS:** `match-rank-card--child-*`; `mural-playful-analytics-panel` para `.top-entry`; drilldown playful.
- **Docs:** `MURAL-PLAYFUL-TONE-MATRIX-2026-11.md` (mapa desempenho/participantes/explore).
- **Smoke:** Mural app 3 abas + pelada/evento; claro/escuro; share PNG.

### 2026-11-25 — Mural onda 2: card dentro de card + idade/posição atleta

- **UI:** `muralPlayfulNestedTone`; componente `app-mural-rank-entry`; acordeões Explorar/Apoio/Período com `mural-playful-accordion-content` + `playfulChrome` nos filhos; Top 10 app/pelada/evento/confrontos/período/fan/predictions com filhos em tom offset; matriz pai/filho em `docs/MURAL-PLAYFUL-TONE-MATRIX-2026-11.md`.
- **Cloud:** `enrichMuralAthleteRankingMeta` em `07-mural.js` (via `enrichMuralRankingNames` — `age`, `primaryPosition` em athlete/goalkeeper).
- **Modelo:** `MuralRankingEntry.age` / `primaryPosition`.
- **Deploy:** `npm run build:cloud` gerado; publicar `cloud/main.js` no Back4App para meta no Top 10.
- **Build:** `npm run build` OK (prebuild local pode ter bumpado `versionCode` — reverter se não for release).
- **Smoke manual:** Mural app Geral → Top atletas (cor filho + idade + posição após deploy); acordeões Explorar e Resultados por período; pelada/evento Top 10.

### 2026-11-25 — Mural: cartões coloridos + destaques só confirmados

- **UI:** `mural-playful-tone.util.ts`; `playfulChrome` em todas as abas do mural app; acordeões com header pastel; `.mural-playful-screen` colore `ion-card` por `nth-of-type`; rank rows semitransparentes; período em `app-playful-card`; matriz em `docs/MURAL-PLAYFUL-TONE-MATRIX-2026-11.md`.
- **Cloud:** `collectConfirmedEvent/PeladaParticipantUserIds` (`10-pelada.js`); filtros `filterPerformancesToConfirmedParticipants` / `filterVoteRowsToConfirmedTargets` em `07-mural.js` (rankings, período, explore, dashboard, quorum participantes).
- **i18n:** `mural.rule.common.effectiveConfirmation` (pt/en/es) anexado no `app-mural-share-button` (exceto regras puramente de confronto).
- **Deploy:** `npm run build:cloud` + publicar `cloud/main.js` no Back4App (obrigatório para rankings em prod).
- **Smoke:** Mural app (3 abas + acordeões), pelada > mural Top 10, event-mural Conquistas/Top 10, claro/escuro.

### 2026-11-24 — Layout playful (mural Conquistas / texto vertical)

- **Causa:** `playful-grid` 2 colunas até 380px + cabeçalho tile `icon + h4 + share` em ~50% largura → títulos i18n longos quebram por letra (event-mural Conquistas).
- **UX (regras):** coluna mín. **280px**; telefone portrait **1 coluna**; título tile **linha inteira**; ícone/share na linha abaixo; showcase **coluna** dentro de tile; `overflow-wrap: break-word` (sem `break-all`).
- **Arquivos:** `playful-grid.component.scss`, `mural-highlights-panel.component.scss`, `mural-showcase-entry` via `::ng-deep`, `global.scss` (h2–h4 em `mural-card-header-row`), `origin-columns` (mural + highlights), drilldown `200px` (location-top, participant-stats).
- **Smoke:** event-mural Conquistas, Board, search/events grids (2 col só se ≥280px/célula).

### 2026-11-24 — i18n aba Board / mural onda 8

### 2026-11-24 — i18n aba Board (mural onda 8)

- **Causa:** subcomponentes do `mural-app-feed` com literais PT; `check:i18n:scan:v2` **0** por `PT_HINT` sem acento.
- **Chaves:** `scripts/i18n-wave8-mural-extra.js` (+52 chaves; **2643** total) — showcase, predictions, locationTop, mediaTop, explore, erros mural, confrontos highlights.
- **Componentes:** `mural-showcase-entry`, `mural-highlights-panel`, `mural-prediction-rankings`, `mural-location-top-rankings` (`profileRole.*` + `locale$`), `mural-media-top-card`, `mural-explore-curiosities`, `mural-event-context` (`formatAppDateTime`), `mural-confrontos-panel`, `mural.page.ts`.
- **Scanner:** `PT_HINT` ampliado em `scan-i18n-hardcoded-v2.js`; mural Board fora dos hits P0/P1.
- **P2:** [`I18N-WAVE8-P2-BACKLOG.md`](I18N-WAVE8-P2-BACKLOG.md) — smoke + support-ops + media meta `Autor`.
- **Build:** `npm run build` OK (prebuild bump local `0408` — reverter se não for release).

### 2026-11-24 — PhotoPost galerias contextuais

### 2026-11-24 — Galerias PhotoPost (evento, time, lenda, atleta)

- **Cloud:** `20-photo-posts.js` — `PhotoPost`, `createPhotoPost` / `listPhotoPosts` / `deletePhotoPost`, `configurePhotoPostClassPermissions`; confirmacao via `computeRegistrationEffectiveConfirmation` em eventos; presidentes/lendas via `assertTeamPresident` / `assertLegendRegisteredBy`.
- **Cliente:** `photo-post.service.ts`, `app-photo-gallery`; mural do evento (fotos do jogo + bloco imprensa leitura); `team-profile` (imagens cadastro + galeria); lendas atleta/time; `profile-view` atleta com `includeEventPhotos`.
- **Deploy:** `npm run build:cloud` + publicar `cloud/main.js`; REST `configurePhotoPostClassPermissions` (Master Key).
- **i18n:** chaves `photoPost.*`, `teamProfile.photosSection`, `eventMural.hub.pressPhotosTitle` (pt/en/es).

### 2026-11-24 — Mural: "?" e compartilhar (playful / evento)

- **`app-mural-share-button`:** `resolveTarget` usa `.cb-playful-card__shell` após `ion-card`; `ruleText` com fallback `ruleKey` em **evento** e cadeia **pelada** (`pelada` / `peladas` / `default` / base).
- **`mural-highlights-panel`:** tiles Conquistas (goleador, goleiro, time amado, juiz/promessa) com `app-mural-share-button` + SCSS `.mural-playful-tile__head`.
- **`event-mural`:** share/? nos headers de Mídia e Palpites (colapsados); `.mural-card-header-end` em `global.scss`.
- **Pelada Top 10:** `ruleKey="mural.rule.top10"`; i18n `mural.rule.top10.peladas` (pt/en/es).
- **Gotcha:** share PNG só funciona se o botão estiver dentro de `ion-card` ou `app-playful-card` (shell).
- **Build:** `npm run build` OK.

### 2026-11-24 — Manual site fase 2 + i18n services (onda 7)

- **Site** `controledebolasite` `2ed904b`: 0 placeholders MDX; cadastro 6 passos; ciclo de vida 6 abas; figuras com JPEGs existentes; push → deploy Cloudflare.
- **Capturas ainda humanas:** `p-lista-peladas`, `p39-separacao-media-cb`, `p46-portaria-entradas`, `p57`/`p58` (rótulos no MDX).
- **i18n:** `serviceError()` em `parse-error.util.ts`; `referee-invitation` + `role-profile` migrados; [`I18N-SERVICES-BACKLOG.md`](I18N-SERVICES-BACKLOG.md); `npm run check:i18n` OK (+36 chaves).

### 2026-11-24 — Recapitulação coordenador (reinstall Windows)

- **Tríade de entrada (obrigatória):** `AGENTS.md` → classificar simples/complexa (`.cursor/rules/agent-documentation-gate.mdc`) → se complexa, `docs/GUIA-CICLO-DE-VIDA-E-ARQUITETURA.md`; contexto recente **sempre** neste cache antes de varrer código.
- **Perdido com SO (mitigação):** chats Cursor antigos — usar este cache + git remoto; **mantido no clone:** `environment.local.ts`, `android/keystore.properties`, `node_modules`, build **403** / marketing `1.0.16`.
- **Ambiente pós-recap:** git `safe.directory` em `D:/Ita/git/minhapelada`; Python 3.12 + `pip install graphifyy` (+ `anyio` para `graphify query`); `graphify update .` → `graphify-out/` (8045 nós, nov/2025).
- **Git:** `HEAD` = `origin/main` @ `428bd58` (release 1.0.16 build 398); **muitas alterações locais não commitadas** (nov/19: arbitragem, cadastro, Cloud `01f`, mailbox, i18n).
- **Delegação (custo):** mapas “onde fica X?” → subagent **explore** (quick/medium); fluxo página+serviço+Cloud → **Coordenador**; CI loja → **ci-investigator**; Bugbot/Security só se humano pedir.
- **Pendências herdadas (nov/2025):** deploy Cloud após todo touch em `cloud/source/`; i18n `throw` em `core/services/`; checklist manual `PROD-READINESS-CHECKLIST-2026-10-31.md`; manual/site `MANUAL-CAPTURA-STATUS.md`.
- **Retomada sugerida:** smoke `build:cloud` + `check:i18n:scan:v2` + `npm run build`; validar Back4App prod (`01f`, mailbox `03`).

### 2026-11-19 — Arbitragem Opção A (event-detail)

- **UI:** card `app-event-referee-arbitration-card` (status chip, linha do tempo confronto, atalhos pelada, CTA contratação + inbox); painel `referee` com sugestões proativas (proximidade + histórico pelada + nota mural).
- **Serviços:** `listPeladaRefereeShortcuts`, `suggestRefereeCandidatesForEvent`; util `referee-hiring-state.util.ts`.
- **Sem Cloud novo** — só cliente.

### 2026-11-19 — Cadastro: foto + nascimento obrigatorios; reputacao altura mural

- **Wizard `register`:** passo `photo` (entre local e verificacao); `birthDate` obrigatorio (`app-birth-date-picker` `[required]`); upload avatar apos `registerUser`.
- **Cloud:** `04-auth-signup.js` exige `birthDate`; novo `01f-user-app-reputation.js` — `appUsageReputation` / `muralHeightGamingSuspected` (altura ≤140 cm sem nascimento); hooks `AthleteProfile` + `User.birthDate`; `07-mural.js` exclui bloqueados de destaques de altura.
- **Deploy:** `npm run build:cloud` + publicar `cloud/main.js`.

### 2026-11-17 — Play: falha atualizar build 398

### 2026-11-17 — Play: “Não foi possível instalar” ao atualizar build 398

- **Play:** `versionCode` **398** / `2026.11.15.0398` = commit `428bd58`; main local já **399** — irrelevante para loja, mas bloqueia downgrade no aparelho se sideload > 398.
- **Back4App `main.js`:** não causa erro de instalação na Play (só runtime pós-abrir).
- **Hipóteses P0 (dispositivo):** assinatura conflitante (APK release local/USB vs Play App Signing); `versionCode` instalado **>** 398; espaço/cache Play.
- **Sandbox:** `com.minhapelada.app.sandbox` — não sobrescreve app da Play (`com.minhapelada.app`).
- **ADB:** Samsung SM-A376B — `versionCode` **397**, `installerPackageName=null` (sideload); upgrade Play **398** falhou por assinatura.
- **Resolvido:** desinstalar APK local → instalar só pela Play; próximas atualizações da loja devem funcionar.
- Relatório: agent explore [Android Play install audit](aa0fd8fc-aed1-4d72-b4a3-45b3a3cfd75c).

### 2026-11-16 — Caixa: inscricao no evento (torcedor e demais perfis)

- **Causa:** `afterSave EventRegistration` so gravava `AppMessage` com `profilePresentationStatus === 'pending'`; inscricao direta (ex. torcedor Arena Fire) nao aparecia na Saida.
- **Correcao:** `notifyEventRegistrationMailbox` em `03-push-notifications.js` — toda inscricao nova (exceto convite/contrato) gera `AppMessage` (`event_registration` ou `profile_presentation_request`); push so no fluxo pendente.
- **Limpeza:** removido `createAppMessage` com `senderId === recipientId` em `05-legends.js` e `15-amateur-teams.js` (nunca persistia).
- **Deploy:** `npm run build:cloud` + publicar `cloud/main.js` no Back4App (obrigatorio para efeito em prod).
- **Smoke:** inscrever como torcedor → Inbox Saida → “Mensagens enviadas”; admin → Entrada.

### 2026-11-15 — i18n onda 6 (varredura hardcode → chaves)

- `scripts/scan-i18n-hardcoded-v2.js` + `check:i18n:scan:v2` / `strict:v2`; backlog [`I18N-WAVE6-BACKLOG.md`](I18N-WAVE6-BACKLOG.md).
- `scripts/i18n-wave6-extra.js`; **2510** chaves; v1 e v2 scan **0** hits; P0 pelada-detail alerts/erros migrados.
- Domínios: profile/login/views, confronto/time, papéis apoio evento, `user-bar`, hiring panel, gate/material.
- Gotcha: v2 ignora `return 'mural.rule.*'` (chaves i18n) e formatação telefone com `.slice`.
- Pendência: erros `throw new Error` em `core/services/` (fora da onda 6 cliente UI).

### 2026-11-15 — i18n onda 5 (JOIN, searchbar, scan 0)

- `event-register.*` completo; `registration.membershipType.*`; `I18nService.ionInputRemountKey` + `@for` em `ion-searchbar` (participants, convocation, search, inbox, peladas).
- `scripts/i18n-wave5-extra.js` (~200+ chaves onda 5); **2329** chaves; `check:i18n:scan` **totalHits 0**.
- `parse-error.util` + `setParseErrorI18n` no init; telas apoio evento (massagista, palpites, hiring, coach, midia).
- Smoke: `I18N-SMOKE-XAIANA.md` itens 5a / 5a2 (Participantes + wizard JOIN).
- Build OK.

### 2026-11-15 — i18n: menu troca idioma + onda 4

- Menu: Action Sheet (fim do alerta rádio); `applyAppLocale` + `ApplicationRef.tick`; tabs/mural/profile `locale$`.
- P0/P1 strict **0**; ~1839 chaves; pelada cotinhas/caixa/settings; event-mural `drillTitle` i18n.
- P2/P3 **248** hits residuais (`I18N-WAVE4-BACKLOG.md`); smoke atualizado em `I18N-SMOKE-XAIANA.md`.
- Teste: `i18n.service.spec.ts` (3 casos). Build OK.

### 2026-11-14 — i18n smoke en-GB: Busca + mural Explorar (pós-WhatsApp)

- `search.*` legend prompt, histórico de times, erros TS; datas com `formatAppDateTime`.
- `mural-highlights` torcedores + empty states; `mural-app-feed` `mural.playful.noData`.
- **1739** chaves; build **0380** (prebuild bump local — reverter se não for release).

### 2026-11-14 — i18n onda 3 (core, pelada, about, gate scan)

- `scripts/i18n-wave3-extra.js`; **1691** chaves; `locale-datetime.util`, `event-status-i18n.util`, overview/participants/about/event-mural views.
- `event-detail` locale$ + fechamento inscrições i18n; chip pelada usa `registrationsOpen` (sem comparar PT).
- `npm run check:i18n:strict` (P0+P1 gate); `audit:i18n:pt-accents` → `docs/I18N-PT-BR-ORTHOGRAPHY.md`.
- Scan ~360 hits (P0 mural-highlights/cotinha admin ainda abertos). Build **0371**.
- Pendente: mural-highlights empty states; cotinhas labels pelada-detail; `formatEffectiveMembershipLabel` i18n.

### 2026-11-14 — i18n onda 2 (analytics, account-edit, event-detail, event-mural hub)

- `scripts/i18n-wave2-extra.js` (+~190 chaves); **1502** chaves; scan **370** hits (era 389).
- `mural-performance-analytics` HTML completo + goal types; `mural-participant-stats` drilldown/empty states.
- `account-edit` wizard HTML + alertas TS; `event-detail` tiles/ações + toasts principais (notify, voting, gate, material, GK).
- `event-mural` título, hub Top 10, quorum, retry. Build **0369** OK.
- Pendente: `event-mural` drill-down restante, `team-form`, wizards cadastro, HTML `event-detail`.

### 2026-11-14 — i18n cobertura (P0/P1)

- `scripts/scan-i18n-hardcoded.js`, `npm run check:i18n:scan`; onda 1 P0 mural/pelada.
- `profileRole.*` + `ion-back-button` `common.back`.

### 2026-11-13 — i18n completo (Xaiana / Play)

- `npm run check:i18n` — 1220 chaves pt/en/es; scripts `check-i18n-parity.js`, `build-i18n-missing-packs.js`, `apply-i18n-code-migration.js`.
- UI: `event-detail` convite/título; `mural-app-feed`, `mural-period-rankings-card`; `profile`; `account-edit` (parcial).
- TTS: `MuralRuleSpeechService.toSpeechLang()` BCP47.
- Docs: `I18N-SMOKE-XAIANA.md`, `I18N-HARDCODED-REPORT.md`, `AUDITORIA-PLAY-I18N` atualizada.
- Pendente: toasts/erros TS em `event-detail`; wizard completo `account-edit`; `team-form`/`team-profile`.

### 2026-11-13 — Growth: medicao e funil convite

- Cliente: `SignupAttributionService`, deep link utm; `event-detail` **Chame a galera**; `shareInviteAfterEvent`.
- Cloud: `signupSource` em `04-auth-signup.js`; `getGrowthSignupStats` em `02-core.js` — **publicar** `cloud/main.js`.
- Docs: `GROWTH-KPI-WEEKLY.md`, `GROWTH-DELIVERY-AUDIT-2026-11-13.md`, `GROWTH-SEO-GUIA.md`.
- Site (repo controledebolasite): CF Web Analytics token, OG `/app`, SEO Recife.

---

### 2026-11-13 — Screenshots Suiane → site

---

### 2026-11-13 — Manual site: lote Suiane Rana (17 JPEGs)

- Renomeados `.jpg.jpeg` em `imagens/Manual/Novas`; QA: lista errada (wizard nova pelada) + `p-lista` com aba Início.
- `controledebolasite` `98c6439`: caps 01/06/11/15 + 17 arquivos `public/guia/`; 16 placeholders MDX restantes.
- Relatorio: [MANUAL-SCREENSHOT-REPORT-2026-11-13.md](MANUAL-SCREENSHOT-REPORT-2026-11-13.md).

### 2026-11-13 — Revisao ajuda/manual build 356 (fase 1 app)

- i18n: `screen.help.home` (6 portas + Início), `screen.help.mural` (Explorar/período/local), `screen.help.peladas`, `mural.app.help`, `about` (lightbox); en/es chaves `legend-*-edit` / `legend-team-view`.
- Bugs P1: lightbox toque fecha em scale 1; `mural-period-rankings-card` recarrega ao mudar `locationFilter` / `appBucketTab`.
- Docs: [MANUAL-SITE-GAP-LIST-2026-11.md](MANUAL-SITE-GAP-LIST-2026-11.md), matriz/captura WhatsApp (+6 prints playful), status 31 obrigatórios.
- **Pendente:** site `controledebolasite` fase 2; JPEGs familia; commit opcional app.

### 2026-11-12 — Lightbox: zoom com botoes, pinça e arraste

- [`image-lightbox.component`](src/app/shared/components/image-lightbox/): +/−/ajustar, pinch/pan, toque no fundo fecha só em scale 1.
- i18n `imageLightbox.*` em pt-BR, en-GB, es-ES. Sem Cloud; APK após build.

### 2026-11-12 — Mural: Estado/Cidade/Bairro nos cards individuais (App, Pelada, Evento)

- Cloud `07-mural.js`: `muralAthleteLocationFieldsFromAddress` em rankings (`enrichMuralRankingNames`), conquistas/curiosidades (`buildMuralShowcaseFromParticipantRow`, `enrichExploreShowcaseWinner`), `getMuralParticipantProfiles`.
- UI: `app-mural-showcase-entry` (Estado/Cidade/Bairro); pipe `muralAthleteLocationLine` nos top rankings (app, pelada, evento).
- **Deploy:** republicar `cloud/main.js`; APK build **0351** apos Cloud.

### 2026-11-12 — Explorar altura/mapa, picker de atleta, desempate `User.createdAt`

- Cloud `getMuralExploreCuriosities`: app scope usa `loadExploreAthleteProfileRows` (AthleteProfile + User.address), nao so EventRegistration.
- Cloud mural: desempate cadastro mais antigo em rankings, spotlights periodo, top local e analytics performance.
- `listAthleteHiringCandidates` / `searchLegendAthleteRefs`: idade, bairro, posicao; UI `team-form` + `legend-team-form` com Ver perfil.
- **Deploy:** republicar `cloud/main.js` (07 + 05 + 11); APK apos Cloud.

### 2026-11-11 — Mural app: spinner infinito em Explorar / Curiosidades

- **Causa:** `[locationFilter]="activeLocationFilter()"` em `mural.page.html` criava objeto novo a cada CD → `app-mural-explore-curiosities` chamava `reload()` em loop.
- **Correcao:** propriedade estavel `locationFilter` em `mural.page.ts` + `muralLocationFiltersEqual` no `ngOnChanges` do componente; mensagem `mural.explore.loadFailed` se Cloud falhar.
- **Drill-down:** botao Voltar (`common.back`, outline + chevron) em `mural-participant-stats` e `mural-location-top-rankings` (ja existia `backLevel`, UI reforcada).
- **Escopo do bug:** mural **app** (aba Geral/Peladas/Confrontos); pelada/evento nao passam filtro instavel.
- APK sugerido: build **0345** apos `npm run install:android`.

### 2026-11-11 — Explorar/Curiosidades: cards scout + faixa etaria + mapa

- Cloud: `getMuralExploreCuriosities` em `07-mural.js` (scout goal types, votos 50+/sub20, altura, UF/cidade/bairro; desempate `User.createdAt`).
- UI: `app-mural-explore-curiosities` em mural app (accordion), pelada (accordion) e evento (hub curiosities).
- i18n: `mural.explore.*`, `mural.rule.explore.*` (pt/en/es).
- **Deploy:** republicar `cloud/main.js` + APK build **0342**.

### 2026-11-11 — Mural: gols e cartoes so da sumula do juiz (Producao)

- Cloud: `resolveMuralRefereeOnlyStat`, `computeMuralRefereePerformanceScore` em `08-scout-referee-performance.js`; `07-mural.js` sem `statsConflictSource`/scout fallback em rankings, periodo, Melhor Pelada; `beforeSave Pelada` força `referee`.
- UI: removido select divergencia scout/juiz em `pelada-detail`; `effective-performance.util` mostra gols so com sumula.
- i18n: `mural.rule.goleador.*`, `mural.rule.period.*`, `coach.hint.scoutBody` (pt/en/es).
- **Deploy:** `npm run build:cloud` + publicar `cloud/main.js`; smoke P4/P4b.

### 2026-11-11 — Acordeao Resultados por periodo + perfil juiz (cartoes)

- Cloud: `getMuralPeriodSpotlights`, `muralPeriodWindow` (sem dom-sab, mes, ano), `refereeCardStats` em `getRolePublicProfile`.
- UI: acordeao abaixo de Explorar (aba Geral); 6 metricas + share/`?`; pelada mantem card legacy.
- Smoke P4/P5 em [`SMOKE-TEST-PRE-INSTALL.md`](SMOKE-TEST-PRE-INSTALL.md).

### 2026-11-10 — Mural Geral: Resultados por periodo + filtros (Primeiro Coordenador)

- Card `app-mural-period-rankings-card` em **Explorar / Curiosidades** (aba Geral); removido do hero.
- Titulo fixo; abas GOLS / AMARELOS / VERMELHOS (sem cabeca); linha `Período: …` + `filterCaption`; lista com avatar + apelido + total.
- Conquistas playful: `filterCaption` na secao; **Time mais amado** com `app-team-shield` no tile.
- Cloud: `getMuralPeriodRankings` retorna `avatarUrl` — republicar `cloud/main.js`.

### 2026-11-10 — Producao UX (escudos, lightbox, times, growth, mural periodo)

- Escudos: `TEAM_SHIELD_BUNDLED.sport` (Wikipedia PT), guard TheSportsDB `sport`, API key `123`, script `npm run audit:team-shields`.
- Lightbox: `user-avatar`/`team-shield` `[zoomable]`; Home, perfis, lista de times, time lenda.
- Cloud: `05b` `imageUrl` em `teamLinks`; `getMuralPeriodRankings` em `07-mural.js`.
- Doc: [`USER-ACQUISITION-GROWTH.md`](USER-ACQUISITION-GROWTH.md); convite com UTM.
- Smoke P1–P3 + L1–L5 em [`SMOKE-TEST-PRE-INSTALL.md`](SMOKE-TEST-PRE-INSTALL.md).

### 2026-11-10 — Vinculo atleta ↔ times (lenda roster + membership)

- Cloud: [`05b-athlete-played-teams.js`](../cloud/source/05b-athlete-played-teams.js) — `getAthletePublicProfile.teamLinks`, sync em `05-legends.js` (`updateAmateurLegendTeam`/join), `removeAthletePlayedTeamLink`, `reconcilePlayedTeamLinksFromRosters` (Master/`PROD_PURGE_SECRET`).
- Cliente: [`played-team-list`](../src/app/shared/components/played-team-list/), [`athlete-played-team.model.ts`](../src/app/core/models/athlete-played-team.model.ts), modal [`amateur-team-search-modal`](../src/app/shared/components/amateur-team-search-modal/) Ver perfil + Vincular; [`legend-suggest-input`](../src/app/shared/components/legend-suggest-input/) Ver perfil.
- Gotcha: elenco lenda **nao** refletia no perfil ate agregar roster + backfill; publicar `cloud/main.js` e rodar **reconcile** uma vez em prod (API Console).
- Smoke: L1–L5 em [`SMOKE-TEST-PRE-INSTALL.md`](SMOKE-TEST-PRE-INSTALL.md).

### 2026-11-09 — Plano producao: CPF, UX temas, badge, event-detail

- Cloud: [`02d-user-cpf-integrity.js`](../cloud/source/02d-user-cpf-integrity.js) — `inventoryDuplicateCpfs`, checagem dupla no cadastro; doc [`USER-CPF-INTEGRITY.md`](USER-CPF-INTEGRITY.md); `cloud/main.js` gerado localmente — **publicar Back4App + rodar inventario** (operacao manual).
- Cliente: `registerViaClient` so fora de `environment.production`; user-bar badge envelope = `countUnread` only; convites badge amarelo separado.
- Temas: Convidar/Mural por paleta (`resolveHomeDoorInviteMuralTokens`), contraste via `theme-contrast.util`; migracao storage `default` → `controle_de_bola`.
- Event-detail: [`action-door-card`](../src/app/shared/components/action-door-card/), grid `size="6"`.
- Wizards: [`account-edit`](../src/app/pages/account-edit/), [`event-register`](../src/app/pages/event-register/); smoke 12a–12c em [`SMOKE-TEST-PRE-INSTALL.md`](SMOKE-TEST-PRE-INSTALL.md).

### 2026-11-08 — Fase C: wizard role-profile-form (11 perfis pro)

- [`role-profile-form`](../src/app/pages/role-profile-form/): **criação** em passos (`intro` → `rates` → `gear?` → `pix` → `history?`); **edição** = formulário único (como pelada edit).
- [`role-profile-fields`](../src/app/shared/components/role-profile-fields/): seções `rates` | `gear` | `pix`; labels longos com `form-label-wrap`.
- Rascunho `sessionStorage` `role-profile-form-draft` (por função); sair com alerta.
- i18n `roleProfileForm.wizard.*` pt-BR; smoke **#16**; build **322**.

### 2026-11-08 — Mural playful fase 2 (pelada + evento)

- [`mural-highlights-panel`](../src/app/shared/components/mural-highlights-panel/): `playfulChrome` em **pelada** e **evento** (hero, conquistas, faixas etárias, cartões Master/aniversário/juiz).
- [`pelada-detail`](../src/app/pages/pelada-detail/pelada-detail.page.html) aba Mural: `mural-playful-screen` + subcomponentes com `playfulChrome`; Top 10 em `app-playful-card`.
- [`event-mural`](../src/app/pages/event-mural/event-mural.page.html): hubs e drill-down em cartões porta; rankings playful; analytics/participantes com chrome.
- Subcomponentes: `mural-prediction-rankings`, `mural-fan-highlights`, `mural-media-top-card`, `mural-participant-stats`, `mural-performance-analytics` — input `playfulChrome`.
- Tokens globais: `.mural-playful-screen` em [`global.scss`](../src/global.scss); i18n `mural.playful.craquePelada|Event|ageBands*` em pt-BR.

### 2026-11-08 — Pós-teste Samsung (wizard + mural)

- `I18nService.t` aceita `{current}` e `{{current}}`; `wizardProgress()` centraliza passos.
- [`form-wizard`](../src/app/shared/components/form-wizard/): `?` por passo + **Sair e continuar depois**.
- Mural aba **Geral**: hero playful + grid conquistas + ranking ([`mural-highlights-panel`](../src/app/shared/components/mural-highlights-panel/), [`mural-app-feed`](../src/app/shared/components/mural-app-feed/)).
- Cloud: `Quanto é` confirmado em `cloud/main.js` L2928 (25207 linhas — diff mínimo no 04-auth).

### 2026-11-08 — Home hub + wizards + ajustes família

- **Home:** [`peladas.page.ts`](../src/app/pages/peladas/peladas.page.ts) — portas **Convidar amigos** (`AppInviteShareService`) e **Mural do app**; grid 2×3 compacto; user-bar com zoom na logo/avatar em `/tabs/home` ([`image-lightbox`](../src/app/shared/components/image-lightbox/)).
- **Diretórios:** FAB **+** em confrontos ([`home-directory.page.html`](../src/app/pages/peladas/home-directory.page.html)) → `/desafio-create`.
- **Wizards:** [`form-wizard`](../src/app/shared/components/form-wizard/) + rascunho `sessionStorage`; [`pelada-form`](../src/app/pages/pelada-form/) (criação); [`desafio-create`](../src/app/pages/desafio-create/).
- **UX:** `address-form` aviso amarelo só após `armIncompleteHint()`; birth-date **Mês** i18n; **Roupeiro** em labels; captcha Cloud `Quanto é` ([`04-auth-signup.js`](../cloud/source/04-auth-signup.js)).
- **Build:** release **2026.11.08.0314** (314); publicar `cloud/main.js` no Back4App.

### 2026-11-06 — Tab bar: recalibração altura (ícones cortados)

- Compactação anterior (`max-height: 40px`, padding 2px) deixou cápsula irreconhecível e faixa branca entre grade e rodapé.
- [`tabs.page.scss`](../src/app/tabs/tabs.page.scss): `--cb-tab-bar-capsule-height: 52px`, botões `min-height: 42px`, tokens `--cb-tab-bar-margin-bottom` / `--cb-tab-bar-stack`.
- [`global.scss`](../src/global.scss): `app-tabs ion-content` padding-bottom = stack + 6px (sem folga extra).

### 2026-11-06 — Tab bar global em /tabs

- Rodapé compacto só em [`tabs.page.scss`](../src/app/tabs/tabs.page.scss) (único `ion-tab-bar` do app).
- [`global.scss`](../src/global.scss): `app-tabs ion-content` — `--padding-bottom` com `--cb-tab-bar-stack` em **todas** as abas (Android e demais); rotas fora de tabs mantêm `app-bottom-inset`.
- Fallback `--cb-tab-bar-stack: 54px` em [`variables.scss`](../src/theme/variables.scss).

### 2026-11-06 — Tab bar: altura e sobreposição na home

- **Problema:** cápsula alta (`padding` topo + `min-height` 48px + `margin` com `--app-bottom-inset`) sobrepunha Times/Usuários; `home-hub-content` com `--padding-bottom: 8px` não reservava a cápsula.
- **Fix:** [`tabs.page.scss`](../src/app/tabs/tabs.page.scss) — padding `2px/4px`, botões ~36–40px, `margin-bottom: max(8px, safe-area+8px)` (sem somar `app-bottom-inset`); token `--cb-tab-bar-stack` no `ion-tabs`.
- **Home:** [`peladas.page.scss`](../src/global.scss) + [`global.scss`](../src/global.scss) — `--padding-bottom: calc(var(--cb-tab-bar-stack) + 10px)`.

### 2026-11-06 — Home + rodape (regressao Samsung)

- **Causa:** em `/tabs/home` o `ion-header` (user-bar) fica no `TabsPage`; o `ion-content` da home nao recebe `--offset-top`, com `--padding-top: 0` o hero subia por baixo da toolbar. O `--padding-bottom` nativo Android somado ao inset extra no shell empurrava o conteudo e agravava o corte do avatar.
- **Home:** [`peladas.page.scss`](../src/app/pages/peladas/peladas.page.scss) — `--padding-top: safe-area + --cb-tab-shell-toolbar-height`; `--padding-bottom: 8px`; shell sem `padding-top` duplicado. [`global.scss`](../src/global.scss) — `ion-content.home-hub-content` sem o `padding-bottom` grande do Android (evita duplicar inset com a tab bar).
- **Token:** [`variables.scss`](../src/theme/variables.scss) — `--cb-tab-shell-toolbar-height: 56px` (alinhar com user-bar).
- **Hero:** [`home-hub-hero.component.scss`](../src/app/shared/components/home-hub-hero/home-hub-hero.component.scss) — padding superior reduzido (compensa o padding do `ion-content`).
- **Tab bar:** [`tabs.page.scss`](../src/app/tabs/tabs.page.scss) — `border-radius` nos quatro cantos + mais `margin-bottom`/`padding-bottom` para a borda inferior da capsula ficar acima da navegacao do sistema.

### 2026-11-06 — UX Android: hero abaixo do header + rodapé tab bar visível

- **Home:** [`peladas.page.scss`](../src/app/pages/peladas/peladas.page.scss) `padding-top` no shell; [`home-hub-hero.component.scss`](../src/app/shared/components/home-hub-hero/home-hub-hero.component.scss) sem `padding-top` com altura da toolbar (tabs já têm header externo).
- **Tab bar global:** [`tabs.page.scss`](../src/app/tabs/tabs.page.scss) — `margin-bottom` + `padding-bottom` com safe-area; `ion-tabs` `overflow: visible`; [`global.scss`](../src/global.scss) removido `padding-bottom` extra em `ion-tab-bar` nativo Android (evitava soma com margin e cortava a borda).

### 2026-11-06 — Painéis event-detail (participantes, votacao, convocacao, admin, material, contratacao)

- **`playful-elevated-list` + `lines="none"`** em todas as `ion-list` desses componentes: [`event-detail-participants-panel`](../src/app/shared/components/event-detail-participants-panel/event-detail-participants-panel.component.html), [`event-detail-voting-panel`](../src/app/shared/components/event-detail-voting-panel/event-detail-voting-panel.component.html), [`event-detail-convocation-panel`](../src/app/shared/components/event-detail-convocation-panel/event-detail-convocation-panel.component.html), [`event-detail-admin-settings-panel`](../src/app/shared/components/event-detail-admin-settings-panel/event-detail-admin-settings-panel.component.html), [`event-detail-material-panel`](../src/app/shared/components/event-detail-material-panel/event-detail-material-panel.component.html), [`event-role-hiring-panel`](../src/app/shared/components/event-role-hiring-panel/event-role-hiring-panel.component.html).
- **`playful-searchbar`** nos searchbars de participantes, convocacao e contratacao.

### 2026-11-06 — pelada-detail + event-detail (listas elevadas)

- **`pelada-detail.page.html`:** `ion-content.cb-playful-ion-content` + `app-playful-page`; todas as `ion-list` de dados com `playful-elevated-list` + `lines="none"`; `ion-searchbar` de eventos/socios com `playful-searchbar`; modal revisao perfil alinhado (`cb-playful-ion-content` + `app-playful-page` + lista elevada).
- **`event-detail-overview.component.html`:** lista de visao geral com `playful-elevated-list` (ja dentro de `app-playful-page` na pagina).
- **`event-detail.page.html`:** modal revisao perfil — `ion-list` de sumulas com `playful-elevated-list`.

### 2026-11-06 — Migração segura listas → playful (3 telas)

- **Padrao:** `ion-content.cb-playful-ion-content` + `app-playful-page` + `ion-list.playful-elevated-list` (estilos em [`global.scss`](../src/global.scss)).
- **Arquivos:** [`about.page.html`](../src/app/pages/about/about.page.html), [`profile-view.page.html`](../src/app/pages/profile-view/profile-view.page.html), [`legends-hub.page.html`](../src/app/pages/legends-hub/legends-hub.page.html) — sem mudanca de TS; searchbar lendas com `playful-searchbar`.

### 2026-11-06 — Toolbar = tab bar, home hub por paleta, hero sem crop

- **Modelo:** [`theme-palette.model.ts`](../src/app/core/models/theme-palette.model.ts) — `toolbarText` em superfícies; `THEME_HOME_HUB_LIGHT` / `THEME_HOME_HUB_DARK` (gradiente + `--cb-home-page-bg` por paleta).
- **Serviço:** [`theme-palette.service.ts`](../src/app/core/services/theme-palette.service.ts) — `--ion-toolbar-color`, `--cb-home-*` em `apply()`; [`user-bar`](../src/app/shared/components/user-bar/) sem `color="primary"` para respeitar toolbar.
- **Tab bar:** [`tabs.page.scss`](../src/app/tabs/tabs.page.scss) — fundo `--ion-toolbar-background`, cantos superiores arredondados, seleção via `--ion-toolbar-color`.
- **Home:** [`home-hub-hero`](../src/app/shared/components/home-hub-hero/home-hub-hero.component.scss) — mais padding-top, `overflow: visible` + ondas com clip no pseudo.
- **Playful controle_de_bola:** [`theme-playful.model.ts`](../src/app/core/models/theme-playful.model.ts) — página/cartões alinhados ao matiz roxo.
- **Doc:** [UI-BRAND-THEME-2026-11.md](UI-BRAND-THEME-2026-11.md).

### 2026-11-06 — Alinhamento ao mock Nicole (cartões + temas)

- **Tons por paleta:** `THEME_PLAYFUL_DOOR_LIGHT` / `THEME_PLAYFUL_DOOR_DARK` em [`theme-playful.model.ts`](../src/app/core/models/theme-playful.model.ts); [`ThemePaletteService`](../src/app/core/services/theme-palette.service.ts) injeta `--cb-playful-tone-*` e `--cb-door-*`.
- **`app-playful-card`:** template com ondas + seta circular quando `interactive` + tom porta — estilos em [`global.scss`](../src/global.scss) (`.cb-playful-card`).
- **Tab bar:** cápsula na aba selecionada — [`tabs.page.scss`](../src/app/tabs/tabs.page.scss).
- **Listas:** classe `playful-elevated-list` — Perfil, Inbox, Mural — [`global.scss`](../src/global.scss) + HTML das páginas.
- **Doc/smoke:** [UI-PLAYFUL-DESIGN-SYSTEM-2026-11.md](UI-PLAYFUL-DESIGN-SYSTEM-2026-11.md); itens **#1c** e **#15** em [SMOKE-TEST-PRE-INSTALL.md](SMOKE-TEST-PRE-INSTALL.md).

### 2026-11-06 — UI playful ampliada (Nicole Fase A–C + event-detail)

- **Tokens/modelo:** [`theme-playful.model.ts`](../src/app/core/models/theme-playful.model.ts); [`ThemePaletteService`](../src/app/core/services/theme-palette.service.ts) define `--cb-playful-*` por paleta e superfície.
- **Componentes:** `app-playful-page`, `app-playful-card`, `app-playful-grid` — [`SharedModule`](../src/app/shared/shared.module.ts).
- **Telas tocadas:** login, register, splash, onboarding, profile-setup, peladas-list, home-directory, home-usuario, search, events (tab), mural, profile, inbox, event-detail (+ modal perfil), todas as subpáginas `event-*` (registro, mural evento, team-split, scout, súmula, palpites, treinador, PF, massagista, torcida, contratação suplementar, portaria, hub/rádio/jornal/vídeo imprensa, narrador, câmera, jornalista), pelada-form, event-create, team-form, desafio-create, confronto-create.
- **Docs:** [UI-PLAYFUL-DESIGN-SYSTEM-2026-11.md](UI-PLAYFUL-DESIGN-SYSTEM-2026-11.md); [UI-REDESIGN-NICOLE-2026-11.md](UI-REDESIGN-NICOLE-2026-11.md); smoke **#15** em [SMOKE-TEST-PRE-INSTALL.md](SMOKE-TEST-PRE-INSTALL.md).

### 2026-11-05 — Home mock Nicole (Fase 1)

- **Escopo:** `/tabs/home` only — [`peladas.page`](../src/app/pages/peladas/peladas.page.ts); hero + grid 2×2; tokens `--cb-home-*` / `--cb-door-*` em [`variables.scss`](../src/theme/variables.scss).
- **Componentes:** [`home-hub-hero`](../src/app/shared/components/home-hub-hero/), [`home-door-card`](../src/app/shared/components/home-door-card/) no `SharedModule`.
- **Docs:** [UI-REDESIGN-NICOLE-2026-11.md](UI-REDESIGN-NICOLE-2026-11.md), [NICOLE-VALIDACAO-HOME-POS-BUILD.md](NICOLE-VALIDACAO-HOME-POS-BUILD.md); exceção marca em [UI-BRAND-THEME-2026-11.md](UI-BRAND-THEME-2026-11.md).
- **QA:** smoke #1, captura `p23-home-portas`; Nicole precisa APK/AAB novo (lista branca = build antigo).

### 2026-11-05 — Xaiana: wizard nao apareceu no iOS

- **Causa:** TestFlight **1.0.9 (295)** / `2026.11.02.0295` — anterior ao commit wizard `5ea684d`.
- **Codigo:** wizard ja em `main`; marketing **1.0.10** (`1c1299a`); AAB **298** Android.
- **Acao:** `release-ipa` na `main` → TestFlight **1.0.10** build **> 295** — [XAIANA-VALIDACAO-UX-POS-BUILD.md](XAIANA-VALIDACAO-UX-POS-BUILD.md).
- **Fix fluxo:** [`post-auth-navigation.service.ts`](../src/app/core/services/post-auth-navigation.service.ts) — Login → Criar conta (sem onboarding) ainda abre `/profile-setup` com path atleta default.

### 2026-11-05 — Coordenador manual + docs (producao)

- **Auditoria:** [MANUAL-DOC-AUDIT-2026-11.md](MANUAL-DOC-AUDIT-2026-11.md) (0 P0); [MANUAL-MDX-INVENTORY-2026-11.md](MANUAL-MDX-INVENTORY-2026-11.md) (28 placeholders, 0 links quebrados).
- **Capturas:** roteiro WhatsApp [MANUAL-CAPTURA-WHATSAPP-PRODUCAO.txt](MANUAL-CAPTURA-WHATSAPP-PRODUCAO.txt); status [MANUAL-CAPTURA-STATUS.md](MANUAL-CAPTURA-STATUS.md) — pendente filhos/APK prod.
- **Site:** integracao pos-fotos [MANUAL-SITE-INTEGRATE.md](MANUAL-SITE-INTEGRATE.md); matriz rev. [MANUAL-SCREENSHOT-MATRIX-2026-10.md](MANUAL-SCREENSHOT-MATRIX-2026-10.md).
- **Script:** `node scripts/check-manual-guia-images.js` (paths irmao `controledebolasite`).

### 2026-11-03 — Profile-setup wizard (fase 2 Xaiana)

- **Escopo:** `/profile-setup` — atleta 3 passos; torcedor 2; profissional rates/pix/gear dinâmico; hints `app-field-help`.
- **Rascunho:** `profile_setup_draft_v1` em [`AppStorageService`](../src/app/core/services/app-storage.service.ts); limpa em skip/finish.
- **Shared:** [`athlete-profile-fields`](../src/app/shared/components/athlete-profile-fields/) `section`; [`role-profile-fields`](../src/app/shared/components/role-profile-fields/) `section`.
- **i18n:** `profileSetup.wizard.*`, `profileSetup.hint.*`, `athleteProfile.*` pt/en/es.
- **Teste:** [`profile-setup.page.spec.ts`](../src/app/pages/profile-setup/profile-setup.page.spec.ts); smoke #12b.

### 2026-11-03 — Cadastro wizard (feedback Xaiana)

- **Escopo:** so `/register` — 5 etapas (identidade, contato, senha, endereco, verificacao).
- **UX:** hints via `app-field-help` (?); rascunho local `register_draft_v1` (sem senha) em [`AppStorageService`](../src/app/core/services/app-storage.service.ts).
- **Arquivos:** [`register.page.*`](../src/app/pages/register/), [`field-help`](../src/app/shared/components/field-help/), `address-form` `hintMode=help`.
- **i18n:** `register.wizard.*`, ortografia pt-BR; en/es espelhados.

### 2026-11-03 — Play Console: Links diretos (dominio nao verificado)

- **Sintoma:** versao 294 — 2 dominios + 6 links Web (`/app`, `/invite`, `/download`) falham verificacao.
- **Causa:** `assetlinks.json` no ar so com SHA da **upload key**; instalacoes pela Play usam **App signing key**.
- **Fix:** Play App signing SHA publicado no site (commit `controledebolasite` `b2bd573`); upload + `A3:8A:7D:…:CD:8D` em `assetlinks.json`.
- **App:** manifest `autoVerify` OK — [AndroidManifest.xml](../android/app/src/main/AndroidManifest.xml).
- **Doc:** [DEEP-LINKS-APP-LINKS.md](DEEP-LINKS-APP-LINKS.md) secao Play Console Links diretos.

### 2026-11-03 — UX producao (Nicole/Xaiana)

- **Atleta:** labels taxa pelada/confronto com wrap + i18n; [`global.scss`](../src/global.scss)
- **Home:** 1ª aba rodape **Inicio**; removido casa do [`user-bar`](../src/app/shared/components/user-bar/user-bar.component.html)
- **Tema:** paleta `controle_de_bola` default (verde+ouro site); dark/light via `THEME_DARK_SURFACES` + [`ThemePaletteService`](../src/app/core/services/theme-palette.service.ts)
- **Doc:** [UI-BRAND-THEME-2026-11.md](UI-BRAND-THEME-2026-11.md); smoke #1/#1b/#1c

### 2026-11-02 — TestFlight 409: bundle version 282 duplicado

- **Erro:** `altool` — build must be higher than **282**; `main` remota tinha `versionCode` **281** → CI prebuild → IPA **282** de novo.
- **Fix:** commit/push `.app-release-state.json` **294** + docs; proximo IPA CI ≈ **295**.
- **Agents:** [IOS-APP-STORE-VERSION-SEQUENCE.md](IOS-APP-STORE-VERSION-SEQUENCE.md) secao *main desatualizada*; [AGENTS.md](../AGENTS.md) TestFlight **A**.

### 2026-11-01 — Auditoria sandbox: Invalid function Confrontos

- **Causa:** APK sandbox atual vs Cloud **Clone_MinhaPelada** desatualizado — `probe:sandbox-cloud` falha em 6 funções P0 incl. `listTeamMatchesForFeed`
- **Fix operacional:** publicar `cloud/main.js` no clone (nao so MinhaPelada)
- **Scripts:** `npm run check:cloud-parity`, `npm run probe:sandbox-cloud`
- **Doc:** [SANDBOX-OPERATIONAL-AUDIT-2026-11.md](SANDBOX-OPERATIONAL-AUDIT-2026-11.md), checklist em [SANDBOX-CLONE-APK.md](SANDBOX-CLONE-APK.md)

### 2026-11-01 — Performance sandbox (clone com muito dado)

- **Cloud [`11-profiles-search.js`](../cloud/source/11-profiles-search.js):** `buildHomeDirectoryUserMap` sem loop `skip` (limit 400/recentes); `searchProfiles` com `catalogBrowse` (query vazia → limit 120, cap 100)
- **Cloud [`05-legends.js`](../cloud/source/05-legends.js):** elenco time lenda em batch (`containedIn`) — evita N+1 em `getAmateurLegendTeam`
- **Cliente:** cache 3 min stale-while-revalidate em [`home-directory.service.ts`](../src/app/core/services/home-directory.service.ts); pull-to-refresh força rede; [`profile-search.service.ts`](../src/app/core/services/profile-search.service.ts) não repete RoleProfile 1000 + Registration 2000 se Cloud catálogo OK; Buscar não faz `preloadCatalog` ao trocar segmento/perfil
- **Deploy obrigatorio:** publicar `cloud/main.js` no Back4App **Clone_MinhaPelada**; APK sandbox: `npm run build:android:sandbox-apk`

### 2026-11-01 — Home Times: Novo Time, elenco lenda, pedido participacao, busca ID/proximidade

- **Home:** segmento `Novo Time` → `/legends/team/new` ([`home-directory.page.ts`](../src/app/pages/peladas/home-directory.page.ts))
- **Time lenda:** `presidentUser` opcional; elenco enriquecido em `getAmateurLegendTeam` ([`05-legends.js`](../cloud/source/05-legends.js)); UI [`legend-team-view`](../src/app/pages/legend-team-view/)
- **Join lenda:** `LegendTeamJoinRequest` — `requestLegendTeamJoin` / `respondLegendTeamJoin` / `listMyLegendTeamJoinRequests`; inbox + [`legend-team-join-request.service.ts`](../src/app/core/services/legend-team-join-request.service.ts); botao **Ver perfil do atleta** tambem em pedidos time ativo
- **Busca:** proximidade lendas (`searchLegendTeamsForPicker` + address) e perfis (`searchProfiles` + address); cliente passa `loggedUserAddress()`; `isParseObjectId` na Home/Buscar
- **ID visual:** [`app-record-id-note`](../src/app/shared/components/record-id-note/)
- **Deploy:** publicar `cloud/main.js` Back4App **MinhaPelada**; build app **0290**
- **Escala:** varreduras limit 200–2000 permanecem — busca por ID O(1); geo-index/paginacao = roadmap

### 2026-10-31 — AAB producao 0288 + pendencias

- **AAB:** `npm run build:android:aab` OK — copia em `releases/app-release-2026.10.31.0288.aab` e `android/.../app-release.aab`
- **APK device:** `gradlew installRelease` falhou — nenhum device `adb` (reconectar Samsung + depuracao USB)
- **Cloud:** publicar `cloud/main.js` no Back4App MinhaPelada (agente sem login) — ver [PROD-READINESS-CHECKLIST-2026-10-31.md](PROD-READINESS-CHECKLIST-2026-10-31.md)
- **Smoke #16 / FLUXO P0:** aguardam device + Cloud publicado

### 2026-10-31 — Home Usuarios: perfil torcedor/profissional "nao encontrado"

- **Sintoma:** Home lista torcedor (`FanProfile` / `primaryRole`) mas `/profile/fan/:id` mostrava "Perfil nao encontrado."
- **Causa:** `getRolePublicProfile` (Cloud 11) exigia `RoleProfile` ou inscricao; ignorava `FanProfile` e `primaryRole` que o diretorio Home ja usa.
- **Fix:** `userHasPublicRoleEvidence` + `loadDedicatedProfileRowForPublicRole` em [`11-profiles-search.js`](../cloud/source/11-profiles-search.js); cliente [`profile-search.service.ts`](../src/app/core/services/profile-search.service.ts) consulta `FanProfile` e fallback se Cloud retorna null.
- **Deploy:** publicar `cloud/main.js` Back4App **MinhaPelada** antes de validar no APK.
- **Smoke:** [`SMOKE-TEST-PRE-INSTALL.md`](SMOKE-TEST-PRE-INSTALL.md) item #16.

### 2026-10-30 — TestFlight: trilha 1.0.8 fechada (90062 / 90186)

- **Sintoma:** `altool --validate-app` — marketing `1.0.8` igual ou menor que versao **aprovada**; train **1.0.8** closed (`90186`).
- **Contexto:** AAB Play **281** / marketing Android ok; IPA usou o mesmo `package.json` **1.0.8** → rejeicao Apple.
- **Fix:** bump **so** `package.json` → **1.0.9** (`9cbdc83`); `versionCode` **281** mantido; novo `release-ipa`.
- **Docs:** [IOS-APP-STORE-VERSION-SEQUENCE.md](IOS-APP-STORE-VERSION-SEQUENCE.md) (secao armadilha AAB+IPA), [AGENTS.md](../AGENTS.md) secao C, [BUILD-ENVIRONMENTS-AGENTS.md](BUILD-ENVIRONMENTS-AGENTS.md) pre-flight iOS.

### 2026-10-30 — Lendas amador: editar + elenco time

- **Cloud:** `updateAmateurLegendAthlete` / `updateAmateurLegendTeam` + `assertLegendRegisteredBy` (`05-legends.js`)
- **App:** rotas `/legends/athlete/edit/:id` e `/legends/team/edit/:id`; forms create/edit; `AmateurLegendService.update*`
- **Views/hub:** botão Editar para `registeredByUserId`; hub — times clicáveis
- **Time lenda:** modal atletas com segmento Em atividade / Atleta lenda + atalho cadastro lenda
- **Deploy:** publicar `cloud/main.js` no Back4App **MinhaPelada**

### 2026-10-30 — Busca times: Em atividade / Time Lenda

- **Cloud:** `searchDirectoryTeamsForPicker` (`05-legends.js`); `listAmateurTeamsForLegend` delega `kind: active`
- **Cliente:** `AmateurLegendService.searchDirectoryTeamsForPicker`; modal compartilhado `app-amateur-team-search-modal` (perfil atleta + lenda atleta)
- **legend-suggest-input** (`pelada_team`): segmento 2 vias no modal e inline (Meus dados); filtro `app_team` vs `legend_team`
- **Buscar → Times:** segmento + rota `/team/:id` vs `/legends/team/:id`; historico de confrontos so em atividade
- **Deploy:** publicar `cloud/main.js` no Back4App **MinhaPelada** antes de testar picker/busca no APK

### 2026-10-30 — Home: usuarios/times/atleta (Primeiro Coordenador)

- **Regressao lista usuarios:** `HomeDirectoryService.listUsers` migrado para Cloud `listHomeDirectoryUsers` / `getHomeDirectoryUser` (`11-profiles-search.js`) — ACL owner-only em `AthleteProfile`/`FanProfile` impedia find client-side
- **Times Home:** segmento Em atividade vs Time Lenda; Cloud `listHomeDirectoryLegendTeams` (`05-legends.js`); rota `/legends/team/:id` (`legend-team-view`)
- **Card atleta na lista:** posicao principal + idade quando perfil principal e atleta
- **Atleta:** campo `AthleteProfile.playedAmateurTeams` + UI em `athlete-profile-form`; merge em `getAthletePublicProfile`
- **Deploy:** publicar `cloud/main.js` no Back4App producao antes de validar no APK

### 2026-10-29 — Producao: auditoria operacional + manual/site

- **Auditoria:** [PROD-OPERATIONAL-AUDIT-2026-10.md](PROD-OPERATIONAL-AUDIT-2026-10.md) — mapa rotas/Cloud, checklists smoke+FLUXO (marcar no device); pre-voo P1 doc only
- **Screenshots:** [MANUAL-SCREENSHOT-MATRIX-2026-10.md](MANUAL-SCREENSHOT-MATRIX-2026-10.md), [MANUAL-CAPTURE-PRINTS-PRIORITY.md](MANUAL-CAPTURE-PRINTS-PRIORITY.md), [MANUAL-PROSE-REVIEW-2026-10.md](MANUAL-PROSE-REVIEW-2026-10.md)
- **Site `controledebolasite`:** cap. 09 tabela MDX corrigida; cap. 15 Usuarios na Home; cap. 00/14 texto; removidos JPEG obsoletos em `public/guia/` (p23-peladas-abas, p50/p56/p62 velhos, 10-times)
- **FLUXO-TESTES:** Fase A alinhada a `/tabs/home` + 5 abas rodape
- **Site prosa (local):** cap. 01, 04, 06, 07, 08, 11, 13, 14, 15 + 00/09 ja editados; **deploy Cloudflare pendente**
- **Pendente:** smoke/FLUXO APK producao; ~19 prints novos; ligar Figure nos MDX apos fotos

### 2026-10-23 — Login unauthorized pt-BR + sandbox no Samsung

- **i18n:** `error.unauthorized` + `I18nService.translateError` / `parse-error.util` mapeiam `unauthorized` (nao mais ingles cru no login)
- **Build sandbox:** `build-android-sandbox-apk.js` patch temporario `google-services.json` para `com.minhapelada.app.sandbox` (FCM ideal: registrar app no Firebase)
- **Device RXGL406LWRM:** `com.minhapelada.app` + `com.minhapelada.app.sandbox` (Demo) — APK `releases/ControleDeBola-sandbox-2026-10-23.apk`
- **Gotcha:** credenciais antigas — **MinhaPelada** pos-purge pode nao ter usuario; **Demo/clone** tem backup pre-purge

### 2026-10-23 — Docs: producao vs sandbox (agents)

- **Guia:** [BUILD-ENVIRONMENTS-AGENTS.md](BUILD-ENVIRONMENTS-AGENTS.md) — MinhaPelada vs Clone_MinhaPelada; APK/AAB/IPA; checklist; link no topo de [AGENTS.md](../AGENTS.md)
- **Script sandbox:** `build-android-sandbox-apk.js` patch `applicationId` `.sandbox` (side-by-side)

### 2026-10-22 — Android APK demo → Clone_MinhaPelada

- **Build:** `npm run build:android:sandbox-apk` — config Angular `sandbox`, `capacitor.config.sandbox.ts` (`com.minhapelada.app.sandbox`)
- **Chaves:** `environment.sandbox.local.ts` (gitignore); example no repo — [SANDBOX-CLONE-APK.md](SANDBOX-CLONE-APK.md)
- **Pos-build prod Android:** `npm run build` + `npx cap sync android`

### 2026-10-22 — iOS loja: trilha 1.0.8 (272)

- **268** 1.0.7 pronta distribuicao (nao reutilizar); **271** presa na trilha 1.0.7
- Repo: `package.json` **1.0.8**, `versionCode` **272** — [IOS-APP-STORE-VERSION-SEQUENCE.md](IOS-APP-STORE-VERSION-SEQUENCE.md)
- IPA: push `main` + workflow `release-ipa` (link no doc)

### 2026-10-22 — App Store: export compliance (criptografia)

- **Classificacao:** HTTPS-only / isento; `ITSAppUsesNonExemptEncryption=false` em [scripts/apply-ios-review-config.js](../scripts/apply-ios-review-config.js)
- **Docs:** [APP-STORE-EXPORT-COMPLIANCE.md](APP-STORE-EXPORT-COMPLIANCE.md), carta EN [export-compliance/encryption-self-classification-en.txt](export-compliance/encryption-self-classification-en.txt)
- **Operador:** TestFlight build 271 questionario + anexar compilacao na 1.0.7 (checklists no doc)

### 2026-10-21 — Go-live purge (plano A): **executado**

- **Backup:** clone `Clone_MinhaPelada`; SMTP `SMTP_*` intacto
- **Execucao:** 1x `prodDataPurge` `dryRun:false`; todas classes em `PURGE_CLASS_ORDER` com `remaining:0` (121 `_User`, 12 `Pelada`, 42 `Event`, etc.)
- **Feito pos-purge:** inventario zeros; 6x `configure*` (2026-10-21)
- **Pendente:** smoke cadastro→pelada→evento; opcional apagar clone / rotacionar `PROD_PURGE_SECRET`

### 2026-10-21 — Go-live purge (plano A): inventario OK, REST path

- **REST Back4App:** path relativo `/functions/prodDataPurgeInventory` — [BACK4APP-CLOUD-FUNCTIONS-CONSOLE.md](BACK4APP-CLOUD-FUNCTIONS-CONSOLE.md)
- **Inventario pre:** [PROD-DATA-PURGE-INVENTORY.md](PROD-DATA-PURGE-INVENTORY.md)

### 2026-10-21 — Go-live: limpeza de base (ferramenta)

- **Cloud:** [cloud/source/19-prod-data-purge.js](../cloud/source/19-prod-data-purge.js); commit `adafdfd`; [PROD-DATA-PURGE.md](PROD-DATA-PURGE.md)

### 2026-10-20 — UX Xaiana (2.1): WhatsApp, manual, ?, site

- **App:** [WHATSAPP-UX-XAIANA-2026-10.md](WHATSAPP-UX-XAIANA-2026-10.md), [UX-AUDIT-2026-10.md](UX-AUDIT-2026-10.md) sprint 3; `screen.help.*` pt/en/es (login, mural, event-detail, pelada-detail); [MANUAL-SCREENSHOTS-PEDIDOS.md](MANUAL-SCREENSHOTS-PEDIDOS.md) prints UX
- **Site:** `controledebolasite` MDX 01, 02, 05, 06, 10 — Home vs rodapé, reset código, 2×10, confiança mural, participantes compactos
- **Pendencia:** fotos listadas no MANUAL-SCREENSHOTS (incl. substituir `23-5 abas`); deploy site após imagens

### 2026-10-20 — iOS TestFlight: trilha 1.0.6 fechada (90186 / 90062)

- **Erro:** marketing `1.0.6` aprovada/fechada — altool rejeita novo build na mesma trilha
- **Fix:** `package.json` → **1.0.7**; AGENTS secao C; bump marketing != bump `versionCode`

### 2026-10-20 — iOS TestFlight: altool upload (build + API + validacao)

- **Build 409:** `versionCode` no GitHub <= TestFlight — bump + push (checklist AGENTS)
- **Upload/API:** secrets `APP_STORE_CONNECT_*`, `.p8` completo; workflow valida PEM + `altool --validate-app` antes do upload
- **Docs:** AGENTS secao iOS expandida; IOS_GITHUB_ACTIONS troubleshooting

### 2026-10-20 — iOS TestFlight: duplicate CFBundleVersion (208)

- **Erro:** altool 409 — build deve ser > `previousBundleVersion` (ex. 208); CI usa `.app-release-state.json` do **GitHub**

### 2026-10-19 — Ajuda (?): regressão /tabs/home

- **Causa:** `resolveScreenHelpKey` só casava `/tabs` e `/tabs/peladas`; Home em `/tabs/home` → `helpKey` vazio → `app-help-balloon` oculto.
- **Fix:** [`screen-help.config.ts`](src/app/core/config/screen-help.config.ts) — `screen.help.home`, lista, portas; i18n pt/en/es; `user-bar` casa → `/tabs/home`.

### 2026-10-19 — Primeiro Coordenador: rodapé e participantes

- **Home:** rota `/tabs/home` (`home-portas.module`); redirect `/tabs/peladas` → home; splash/post-auth/wizard hub em `/tabs/home`
- **Rodapé:** `tabs-footer.util` + `[selected]` por URL (Peladas só em `/tabs/peladas/lista`)
- **Participantes admin:** confirmados com resumo compacto (6 campos) + faixa operacional; i18n `eventDetail.participants.*`

### 2026-10-19 — Primeiro Coordenador + UX Xaiana (2º sprint)

- **Chegou:** SCSS nowrap no botao participantes; i18n `eventDetail.arrival.*`
- **Team split:** `clearEventTeamSplit` Cloud + UI; dirty snapshot desabilita Salvar
- **Scout:** `refereeGoals` no board; incremento tipo limitado pela sumula
- **Perfil:** `sumulaObservations` em `getAthletePublicProfile`; link perfil completo nos modais
- **Pelada help:** TTS em `app-screen-help` `[enableSpeech]`
- **UX:** register/profile-setup/voting copy; `docs/UX-AUDIT-2026-10.md` secao validar

### 2026-10-19 — Feedback familia (Taiuan/Xaiana): notas e UX

- **Mural app:** ranking craque/goleiro com confianca (`applyAppMuralRankingConfidence` em `07-mural.js`); peso avaliador `01e-voter-reliability.js`; UI hint + `evaluatorCountLabel`
- **Evento:** max 2 notas 10 por cedula (`assertEventMuralBallotScoreTenLimit` + UI contador)
- **Login:** reset senha — card pos-envio (codigo no app, nao link); i18n pt/en/es
- **Docs:** `docs/UX-AUDIT-2026-10.md`, smoke + guia mural; **deploy** `cloud/main.js` obrigatorio

### 2026-10-16 — Wizard: fechar ao selecionar pelada ou time

- **Comportamento:** passo `pelada-player-search` / `team-player-search` — ao abrir detalhe com `wizard=peladaJoin` ou `teamJoin`, `dismissJoinSearchStayOnPage()` (dispensado, sem ir para Home); CTA “Continuar sem pedir agora” inalterado
- **Arquivos:** `wizard-tour.service.ts`, `pelada-detail`, `team-profile`; `app-screen-help` no header (`screen.help.pelada-detail`, `screen.help.team-profile`)

### 2026-10-16 — Formularios perfil profissional: vao em branco (Scout/Juiz)

- **Causa:** `global.scss` aplicava `width:100%` em todo `ion-item ion-toggle` (incl. `slot="end"`) + `ion-input`/`textarea` dentro de `ion-item` quebrava altura no WebView Android
- **Fix:** toggle `slot="end"` com largura auto; `role-profile-fields` usa `fill="outline"` fora de `ion-item` (money, textarea, pix, text); toggles permanecem em `ion-item.item-toggle-wrap`
- **Escopo:** profile-setup, role-profile-form — todos os perfis em `ROLE_PROFILE_FIELDS`

### 2026-10-16 — Wizard primeiro acesso: perfil Juiz + pelada

- **UI:** `role-profile-fields` — toggles com `ion-label` + `slot="end"` (corrige vazios no Juiz/scout); `lines="full"` nos demais campos; fan toggle em `profile-setup` alinhado
- **Fluxo other:** `buildOtherWizardFlow` usa `PELADA_PLAYER_SEARCH_STEP` (remove `other-welcome`); hints juiz/scout viram passo `choices` (`continueAfterPelada`)
- **Pelada:** `peladas-list` repassa `wizard=peladaJoin`; `pelada-detail` banner, card eventos abertos / sem inscricao + CTA lista, `completeStepById('pelada-player-search')`
- **i18n:** `coach.wizard.peladaNoOpenEvents*`, `peladaJoinDetailBanner`, `continueAfterPelada` (pt/en/es)

### 2026-10-15 — Scout: detalhe evento + analytics mural zerados

- **Detalhe evento:** `canViewScoutApontamento` = qualquer logado com evento (espelha sumula); edicao = scout confirmado + `isScoutApontamentoEditOpen` (`event.model.ts`)
- **Cloud:** `assertCanAccessScoutApontamento` — consulta para qualquer usuario; scout fora da janela ou evento encerrado = `viewOnly`
- **Mural analytics:** `getMuralPerformanceAnalytics` delegava logica duplicada sem `goalTypes`; agora usa `buildMuralPerformanceAnalyticsPayload` + merge por atleta (`buildSyntheticPerformancesForScoutAnalytics`)
- **Deploy:** publicar `cloud/main.js` (obrigatorio para mural scout no device)

### 2026-10-15 — Mural evento: altura / time amador vazios (regressao)

- **Causa:** `computeHighlights` no ramo `scope === 'event'` **nao** incluia `timeAmadorMaisAmado`, `atletaMaisAlto`, `atletaMaisBaixo` no objeto retornado (campos so existiam no bloco `appBucket`).
- **Fix:** preencher esses campos no ramo evento; Cloud `getEventMuralCuriosities`; fallback participantes + merge; `listParticipantsForEvent` nao trata array vazio do Cloud como sucesso; participantes recarregam a cada entrada no mural.
- **Deploy:** publicar `cloud/main.js` (`getEventMuralCuriosities` + `listEventMuralParticipants`).

### 2026-10-15 — Primeiro Coordenador: wizard time, aba Peladas, curiosidades mural

- **Wizard time (1.1):** `TEAM_PLAYER_SEARCH_STEP` + `PELADA_PLAYER_SEARCH_STEP` com `pauseUntilComplete`; overlay pausa em `/team/:id` e `/pelada/:id`; `home-directory` repassa `wizard=teamJoin`; `team-profile` banner + `completeStepById('team-player-search')` apos pedido; alerta ao fechar wizard sem solicitar (`coach.wizard.leaveJoinSearch*`)
- **Tabs (1.2):** botao Peladas forca `/tabs/peladas/lista` (`tabs.page.ts`)
- **Mural evento (1.3–1.4):** `mergeParticipantProfileFields` em `mural-highlights.service.ts` — altura e time amador de `listEventMuralParticipants` complementam `getMuralParticipantProfiles`; goleiros (`goalkeeper`) no pool de altura
- **Deploy:** publicar `cloud/main.js` no Back4App (curiosidades no device dependem de `listEventMuralParticipants` publicado)

### 2026-10-15 — Voto unico + curiosidades (altura/time amador)

- **Cloud:** `listEventMuralParticipantRows` — confirmados, `favoriteAmateurTeam`/`favoriteProTeam`, `heightCm`; `getMuralParticipantProfiles` com `heightCm`; guard voto em `createEventMuralVoteForTarget` (cedula usa `_ballotBatch`)
- **Cliente:** highlights usam `heightCm` do Cloud (sem query client AthleteProfile); participantes mapeiam campos Meus dados; mural carrega participantes antes dos highlights
- **UI:** card sumula removido do mural; i18n `eventDetail.voting.oneVotePerAccount*`
- **Deploy:** publicar `cloud/main.js`

### 2026-10-15 — Mural do evento: ordem, drill-down, sumula

- **UI:** [event-mural.page](src/app/pages/event-mural/event-mural.page.ts) com pilha in-page (Top 10 / Scout / Notas / Curiosidades / sumula); highlights `layout="eventOrdered"`; Imprensa e palpites colapsados no final
- **Top 10 outros:** so juiz, jornalista, cinegrafista, narrador, gandula (pelada e confronto)
- **Cloud:** `goalTypes` em `getMuralPerformanceAnalytics` (`07-mural.js`); `assertCanViewRefereeSumula` consulta para qualquer logado (`08-scout-referee-performance.js`)
- **Cliente:** `canViewRefereeSumula` no detalhe do evento = qualquer usuario com evento carregado
- **Deploy:** publicar `cloud/main.js` no Back4App

### 2026-10-14 — Convidar amigos (badges na imagem do share)

- **UI:** removido `app-invite-store-links` do wizard/menu/perfil/sobre
- **Share:** badges Play/App Store desenhados na PNG (`assets/invite/*.svg` + `composeInviteImage`); legenda com links Android, iOS e landing `controledebola.com/app`

### 2026-10-14 — Convidar amigos (duas lojas) + Home Usuarios nome

- **Home Usuarios:** `listFullName` na lista
- **Home Usuarios:** campo Nome usa `listFullName` (fallback `profileUserName` / userName do perfil quando `_User.name` nao vem no cliente)

### 2026-10-13 — Primeiro coordenador: Times, versao, fundacao pelada, wizard

- **Home → Times:** Cloud `listHomeDirectoryTeams` (`15-amateur-teams.js`); lista com presidente + escudo (`app-user-avatar`); confrontos usam mesma Cloud em `teamsByIds`
- **Versao completa:** `formatAppReleaseFullLabel()` em `app-release-display.util.ts` (nao sobrescrever `app-release.ts` no bump)
- **Pelada:** `pelada-form` usa `app-birth-date-picker` para fundacao
- **Wizard admin pelada:** passo `pelada-admin-first-event` entre criar pelada e convite; `event-create` completa o passo
- **Wizard time:** apos criar time, navega para `/tabs/peladas` para exibir passo convite
- **Deploy:** publicar `cloud/main.js` no Back4App (funcao nova)

### 2026-10-12 — Regressao header Home (faixa azul + logo distorcido) — **corrigido no app**

- **Manual:** `p23-home-portas` = so `app-user-bar` (ver `docs/MANUAL-SCREENSHOTS-PEDIDOS.md`); nunca houve faixa azul “Controle de Bola” nesta tela
- **Causa:** `EdgeToEdge.enable` no `MainActivity` sem `@capacitor/system-bars` + header duplicado em `peladas.page.html`
- **Aplicado:** `MainActivity` sem EdgeToEdge; `StatusBar.setOverlaysWebView({ overlay: false })`; hub sem `ion-header`; logo fixo em `user-bar.component.scss`; `AGENTS.md` / auditoria alinhados
- **Gotcha:** hub só com `ion-content` precisa `.home-portas-content { --padding-top: var(--ion-toolbar-height) }` senão o 1º card fica atrás da `user-bar` das tabs
- **Pendente humano:** refazer `p23-home-portas.jpeg` apos smoke no Samsung

### 2026-10-12 — Home Usuários: nome no card + gols/cartões/confrontos (súmula)

- **Nome vazio:** `HomeDirectoryUser.displayName` inclui `profileUserName` (campo `userName` dos perfis); busca na lista; `headerDisplayName` em `home-usuario` com fallback do perfil de atleta (Cloud MK)
- **Gols/cartões:** `getAthletePublicProfile` agrega `aggregateRefereeSumulaCareerStats` + `loadEventPerformancesForAthleteUserId` (`08-scout-referee-performance.js`); não usa mais `goals`/`yellowCards` do scout
- **Confrontos (3 meses) e V/E/D:** `getAthleteActivityIndicators` e `computeUserTeamMatchRecord` com `Query.or(user, participantUserId)` nas inscrições
- Cliente: paridade mínima em `getPublicProfileClient` (`athlete-search.service.ts`)
- **Deploy:** publicar `cloud/main.js` no Back4App

### 2026-10-09 — Bugs: FAB Times, busca posição contratação, hora e-mail convite juiz

- **Home → Times (+):** rota errada `/team-form` → `/team/form` (`home-directory.page.ts`); FAB com margem `--app-bottom-inset`
- **Negociação/Contratações (atletas):** filtro e Cloud `listAthleteHiringCandidates` incluem `primaryPosition`; candidatos só-inscrição também recebem posição do perfil atleta
- **Texto convite juiz (23:00):** `formatEventPushDate` em `03-push-notifications.js` usa `timeZone: 'America/Sao_Paulo'` — **publicar** `cloud/main.js` no Back4App
- Build app OK (`2026.10.09.0214`); `npm run build:cloud` OK

### 2026-10-09 — Play Console: DEX (R8) + edge-to-edge + i18n inbox/evento

- Release Android: `minifyEnabled true`, ProGuard Capacitor/plugins/Firebase; mapping no AAB
- Edge-to-edge: `EdgeToEdge.enable` em `MainActivity`; removido `StatusBar.setOverlaysWebView` no Android; fallbacks `--safe-area-inset-*` em `global.scss`. Pacote `@capacitor/system-bars` ainda indisponível no npm — acompanhar Capacitor 8
- i18n: `inbox.*` completo; `eventDetail.teamMatch.*` + alertas comuns; `hiring.*` no painel de contratação
- `docs/AUDITORIA-PLAY-I18N-2026-10-08.md` atualizado

### 2026-10-09 — Separação de times: modos preset + i18n + Cloud

- Modos **Soleiros×Casados**, **Times do coração** (grupos balanceados), **Por idade** (corte 1–99); Manual e Aleatória mantidos; ajuste manual após preset (drag/toque)
- `presetBinarySplit` + `team-split.util.spec.ts`; Cloud `normalizeTeamSplitMode` / `ageThreshold`
- `teamSplit.*` i18n pt/en/es; auditoria atualizada em `docs/AUDITORIA-PLAY-I18N-2026-10-08.md`

### 2026-10-08 — Wizard ramificado (pelada / time / outro)

- `wizard-tour.model.ts`: fluxos dinâmicos (`buildPeladaWizardFlow`, `buildTeamWizardFlow`, `buildOtherWizardFlow`); passos `choices` + cauda por ramo (admin/jogador, presidente/jogador); convite via `AppInviteShareService`
- `wizard-tour.service.ts`: `flowSteps`, `selectChoice`, `completeStepById`, menu sem `participationChoice` usa `WIZARD_TOUR_LEGACY_STEPS`
- UI: múltiplos botões no card; banners em `peladas-list?wizard=peladaJoin` e `times?wizard=teamJoin`
- Hooks: `pelada-form` (create), `team-form` (create), `athlete-profile-form` (`completePendingStep`)
- i18n `coach.wizard.*` pt/en/es

### 2026-10-08 — Mural pelada, Home Times, elenco

- Mural Melhor/Top Pelada: local com UF, admin (avatar+nome), i18n média participantes; desempate `createdAt` (pelada mais antiga)
- Home Times FAB → `/team-form`; perfil do time **Pedir para participar**; Cloud `AmateurTeamJoinRequest` + AppMessage; inbox **Pedidos para o elenco**
- Wizard: fechar/fim → Home; **Voltar**; `participationChoice` no storage
- Juiz profile-setup: labels nos toggles (`role-profile-fields`)
- `docs/AUDITORIA-PLAY-I18N-2026-10-08.md`. Publicar `cloud/main.js`

---

### 2026-10-07 — Ranking de peladas no Mural do App

- Aba Peladas: card **Melhor Pelada do App** antes dos destaques; **Top 10 — Peladas** logo abaixo de Top 10 — Atletas. Aba Geral: o mesmo Top 10 entre Top 10 — Times e Top 10 — Treinadores. Aba Confrontos não leva esses cards
- Cloud `getMuralAppDashboard` (`cloud/source/07-mural.js`): calcula uma vez e devolve `bestPelada` e `topPeladas` (até 10) só nos buckets `pelada` e `merged`. Campos: peladaId, name, place, imageUrl, eventsHeld, filledCardsAverage, distinctProfilesAverage, participantsAverage, distinctVotersAverage, votesAverage, redCardsAverage, yellowCardsAverage, hasCash, hasCotinha, hasMailbox
- Critérios: mais eventos realizados (não confronto; `isFinished` ou `endTime` passado; filtro de região em `buildMuralLocationEventQuery`); depois médias de cards preenchidos, perfis distintos, participantes confirmados, eleitores e votos; menos vermelhos e menos amarelos (`yellowCards`/`redCards` uma vez, sem somar `refereeYellowCards`/`scoutYellowCards`); por último caixa, cotinha confirmada e mensagem. Empate: nome
- Cards preenchidos (máx. 8): voto de atleta, gols, goleiro (voto ou defesas/gols sofridos), juiz (voto ou número de súmula), palpite, mídia publicada (`EventMediaPublication`), nascimento, time do coração (`favoriteProTeam` do inscrito confirmado — mesma fonte do card do evento, sem classe nova). Papel goleiro conta como atleta na média de perfis
- **Teto:** 5000 eventos realizados (`MURAL_LOCATION_EVENT_SCAN_LIMIT`), unindo a consulta de tipo ≠ `team_match` e a de tipo ausente (cada uma já limitada a 5000). Lotes: MuralVote 10000/200 scopeId; EventPerformance 3000/50; EventRegistration 2000/50; FanPrediction 1000/50; EventMediaPublication 500/50; RefereeInvitation 500/50; PeladaCashEntry e PeladaCotinha 1000/50; PeladaMembership 1000/20; AppMessage 1000 por 100 `relatedId` candidatos. Caixa, cotinha e mensagem são da pelada inteira, sem filtro de bairro
- Cliente: `mural.model.ts`, `mural.service.ts` (campos opcionais), `mural-app-feed`. Share segue o card de time (`app-mural-share-button` + captura já existente; foto `locationPhoto`, senão sem imagem). i18n: `mural.app.bestPelada.title`, `mural.app.top.peladas`, `mural.rule.melhorPelada.default`, `mural.rule.topPeladas.default`
- **Deploy:** publicar `cloud/main.js` no Back4App. Sem isso os cards ficam em "Sem dados ainda."

---

### 2026-10-06 — Manual: textos alinhados e lista de fotos

- Site `controledebolasite`: capítulos 01, 02, 05, 06, 07, 10, 11, 14 e 15. Home com quatro portas, idioma e tema no menu, busca de usuários, card da caixa, mural de confrontos, Média CB e wizard na lista de peladas
- `p69-ficha-time.jpeg` e `p70-busca-times.jpeg` entraram em `public/guia`. Fotos velhas (23, 50, 56, 62 e a separação antiga) saíram do MDX e ficaram como `{/* print ... */}`
- Lista para fotografar: `docs/MANUAL-SCREENSHOTS-PEDIDOS.md`. Sem commit nem deploy do site

---

### 2026-10-06 — Apple fechou o trem 1.0.5

- Upload do IPA 1.0.5 (207) falhou com 90062 e 90186: a versao aprovada 1.0.5 nao aceita build novo
- `package.json` passou a **1.0.6**. Compilacao continua **207**. O AAB da Play permanece **2026.10.06.0207**

---

### 2026-10-06 — Voltar da ficha do juiz para a lista

- O listener Android em `profile-view` chamava `location.back()` além do voltar do sistema. Um toque pulava a busca e a lista de juízes saía da pilha; o toque seguinte não a recuperava
- A ficha volta a desempilhar uma vez só. A lista de perfis Juiz permanece na tela de busca

---

### 2026-10-06 — Ficha pública do juiz: pontuação por pelada e voltar

- Pontuação 0 no card Peladas: `getRolePublicProfile` (`cloud/source/11-profiles-search.js`) somava `EventPerformance` pelo ponteiro `pelada` e só a linha do próprio juiz. A súmula grava `refereeGoals` na linha do atleta, no evento. Agora a soma usa esses eventos já carregados: gols×3 − amarelos − vermelhos×3, somados na pelada. Espelho: `role-profile-history.service.ts`
- Voltar físico: a ficha usava `window.history.back()`. Em `profile-view`, o listener Android só existe com a ficha aberta; se a URL não mudar, volta para a busca ou a lista
- **Deploy:** publicar `cloud/main.js` de novo. Sem isso a pontuação e os avisos novos da caixa continuam na função antiga

---

### 2026-10-06 — Caixa: card só identidade; avisos entre usuários

- Lista Entrada/Saída: só `Apelido (Nome completo)`, data `dd/mm/aaaa` e hora `HH:mm` (`sentAt`). Título, corpo e avatar saíram do card. Toque abre o texto; Entrada marca lida; Saída não. Não lida na cor primária; lida com opacity 0.55
- Novos `AppMessage`: sócio (`afterSave PeladaMembership`), apresentação de perfil, novo evento, cancelamento/remarcação, aviso do admin aos confirmados, reportagem do jornal
- Já gravavam: desafio, participação, arbitragem, convite/resposta, confronto criado. Fora: `sendContactMessage`, lembrete de 2h, push de teste
- **Deploy:** publicar `cloud/main.js` (22300 linhas)

---

### 2026-10-06 — Restaurar tema padrão

- Cortina de Cores e tema (menu e perfil): botão **Restaurar padrão do app**, com confirmação
- `ThemePaletteService.restoreDefaults()` grava paleta `default` e superfície `dark`. O botão fica desabilitado quando já está nesse par
- Arquivos: `theme-palette.service.ts`, `theme-picker` (ts/html/scss), i18n `theme.restoreDefaults` e `confirm.restoreDefaults`

---

### 2026-10-05 — Busca de usuarios, biometria e wizard

- Usuarios (`/tabs/peladas/usuarios`): a busca casa perfil (Atleta, Juiz, Radialista...) e posicao (goleiro, zagueiro, atacante, meio campo...). A ordem continua pelo endereco de quem esta logado
- Toque no atleta abre a ficha da pessoa com o perfil de atleta na mesma tela (`getAthletePublicProfile`). Os outros perfis seguem em link
- Sair do menu reabre o login com a digital quando a biometria deste aparelho esta ativa. A digital fica acima do formulario
- Wizard: o cartao some enquanto o teclado esta aberto, para o campo de busca da pelada continuar visivel. Abrir pelada e Ver peladas vao para `/tabs/peladas/lista`

---

### 2026-10-04 — Apple fechou o trem 1.0.4

- Upload do IPA 1.0.4 (202) falhou com 90062 e 90186: a versao aprovada 1.0.4 nao aceita build novo
- `package.json` passou a **1.0.5**. Compilacao continua **202** (`CFBundleVersion`). O workflow le a versao de loja do `package.json`

---

### 2026-10-04 — Mural Confrontos: vitorias e gols zerados

- `buildTeamMatchSpotlightCards` somava o placar a partir de `EventPerformance` / `EventRegistration` buscados com `createWithoutData` no `containedIn`. Essa consulta volta vazia; cada confronto entrava 0x0, entao Vitorias, Gols marcados e Gols sofridos ficavam 0
- Agora a busca usa os eventos ja carregados e casa o atleta por `participantUserId` e pelo ponteiro `user`
- **Deploy:** publicar `cloud/main.js` de novo no Back4App

---

---

### 2026-10-04 — Idioma e tema no menu; ajuda da Home

- A segunda linha do `user-bar` (bandeiras + paleta) saiu. O menu tem **Idioma** (alerta com as tres bandeiras) e **Cores e tema** (abre a cortina ja existente, `ThemePickerComponent.showTrigger = false` no app)
- A frase `peladas.hubLead` saiu. A Home usa `app-screen-help` (`peladas.help`), o mesmo botao do Mural

---

### 2026-10-04 — Busca do Wizard, home em quatro portas

- Backup: `D:\Ita\Backups\minhapelada-2026-10-04` (com `.git`; fora `node_modules`, `.gradle-home`, `www`, `android\app\build`, `android\.gradle`, `.angular`, `.gradle`)
- Busca `/tabs/search`: `Event.search` casa nome do evento **ou** nome da pelada (`matchesQuery` no pointer `pelada`). Card destaca `peladaName`. Filtro de bairro em `address.neighborhood`. Atleta: `equalTo` em `primaryPosition` (`FOOTBALL_POSITIONS`). Lista e ficha mostram altura (`formatHeightLabel`) e peso
- **Gotcha:** `listTeamMatchesForFeed` nao manda `peladaName`; confronto so casa a pelada se o campo ja vier na linha
- Home da aba Peladas: hub em `/tabs/peladas`; listas em `lista`, `confrontos`, `times`, `usuarios` e ficha `usuarios/:userId`. Ordenacao pelo endereco logado (bairro, cidade, estado). Eventos dentro da pelada: busca por nome, data e local na lista ja carregada
- Listas novas: `src/app/core/services/home-directory.service.ts` (times e usuarios no cliente, teto 400). Presidente do confronto e endereco do time ficam "—" quando o DTO nao traz

### 2026-10-04 — Inbox, volta do desafio e Media CB na separacao

- Inbox: toque na mensagem abre o texto e, na Entrada, `markRead`. Saida nao marca lida. Nao lida em cor primaria; lida com opacity 0.55. Linha `Apelido (Nome) · data hora` com `counterpartApelido` / `counterpartFullName` (`18-app-mailbox.js`)
- Aceite ida e volta: modal com data, hora e local. Nuvem grava `returnStartTime`, `returnEndTime` (duracao da ida, ou +2h), `returnLocationComplement` e copia `returnAddress`. `confronto-create` preenche so a volta
- Separacao aleatoria padrao: socios em round-robin, demais em cobra por Media CB. Cada time mostra a media no fim
- Push: token em `Parse.Installation` via `registerPushDevice`. Sem token, o push e pulado e o app segue. `getMuralAppDashboard` pesado: falha vira mensagem na tela, nao derruba o app
- **Deploy:** publicar `cloud/main.js` de novo no Back4App

---

### 2026-10-01 — Frase do filtro de regiao nos cards do mural

- Util puro `src/app/core/utils/mural-filter-caption.util.ts` (`muralFilterCaption`): sem estado = `Brasil`; com estado = `Filtro: Estado: …, Cidade: …, Bairro: …` (vazios = `Todas` / `Todos`)
- A frase vai em `MuralPage.locationFilterCaption` e nos mesmos campos `appFilter*` de `shareContextForTab`. Cards do feed (destaques, tops, apoio, Explorar) mostram `<p class="mural-filter-line">` abaixo do titulo — sem `mural-share-exclude`, entra na foto
- Share: faixa e legenda do escopo app usam a mesma funcao. `formatPlace` de pelada/evento permanece
- Cloud Code nao foi alterado

### 2026-10-01 — Caixa de mensagens de verdade (classe `AppMessage`)

- Novo `cloud/source/18-app-mailbox.js`: classe `AppMessage` (registro permanente por mensagem) + helpers `createAppMessage` / `createAppMessages` (Master Key, nunca lancam) + `listAppMessages` / `markAppMessageRead` / `markAllAppMessagesRead` / `countUnreadAppMessages` / `configureAppMailboxClassPermissions`
- Busca: campo `searchText` (minusculo, sem acento — titulo + corpo + nomes dos dois lados) consultado com `matches` escapado
- Ganchos ao lado de cada push: `16-match-challenge.js` (desafio/resposta, remarcacao/resposta, participacao/resposta, arbitragem/aprovacao), `09-events-registrations.js` (`createTeamMatch`, mesmo publico de `collectTeamMatchNotifyUserIds`), `03-push-notifications.js` (`afterSave('RefereeInvitation')`: convite + resposta)
- **Gotcha:** o `afterSave('RefereeInvitation')` tambem dispara na recusa do presidente adversario em confronto (`refereeHiringApprovalStatus === 'rejected'`); a mensagem e suprimida ali para nao duplicar a de `respondTeamMatchRefereeHiringApproval`
- Cliente: `core/models/app-message.model.ts`, `core/services/app-message.service.ts`, inbox com `ion-searchbar` (debounce 350ms) + titulo "Precisa da sua resposta" + lista de mensagens, `app-screen-help helpId="inbox-help" bodyKey="inbox.help"`
- Badge do `user-bar`: pendencias + `countUnreadAppMessages`; falha na contagem cai no comportamento antigo
- **Deploy:** publicar `cloud/main.js` + rodar `configureAppMailboxClassPermissions` (Master Key)
- Sem backfill: o historico comeca na publicacao

### 2026-10-01 — Mural do app: filtro de regiao e 4 destaques na aba Confrontos

- **Filtro em cascata** (Estado > Cidade > Bairro) acima do `ion-segment` em `mural.page.html`; `ion-select interface="alert"` com `label (count)`, opcoes "Todo o Brasil / Todas as cidades / Todos os bairros" (sentinela `__ALL__`) e `ion-chip` com o filtro ativo. Vale para as tres abas
- `MuralService`: `loadLocationOptions(level, filter)` (Cloud `getMuralLocationOptions`; retorna `[]` e a barra fica escondida se a funcao nao existir) e parametros opcionais `state`/`city`/`neighborhood` em `loadAppDashboard()` / `loadTeamMatchDashboard()`
- `mural.page.ts`: `load()` chama os dois dashboards em paralelo (`loadTeamMatchDashboard` deixou de ser condicional) e `enrichDashboardTeamRanks` ficou sincrono recebendo o retorno
- **Aba Confrontos:** `mural-app-feed` recebe `[teamMatchDashboard]` e mostra, antes dos cards antigos, Melhor time / Maior invencibilidade / Melhor ataque (com goleador) / Melhor defesa (com defensor). Chaves `bestTeam`, `longestUnbeaten`, `bestAttack`, `bestDefense` sao **opcionais**: ausentes, o card nao aparece
- **Share:** `MuralShareContext.appFilter{State,City,Neighborhood}` (escopo app, sem mexer no escopo pelada); a regiao sai na faixa de destaque (`buildShareMetaTextLines`) e na legenda
- Ajuda: `app-screen-help helpId="mural-confrontos-help"` so na aba Confrontos (`mural.confrontos.help` nos 3 idiomas) + regras `mural.rule.melhorTime|invencibilidade|melhorAtaque|melhorDefesa`
- **Depende de publicar `cloud/main.js`** com `getMuralLocationOptions` e as 4 chaves novas (Cloud Code escrito por outro agente)

---

### 2026-10-01 — Jogos na ficha (atleta e treinador)

- `getAmateurTeamPublicProfile`: atleta do elenco passa `matchesPlayed` (0 se nao jogou confronto contado deste time)
- Ficha: `N jogos` antes do percentual, nas listas de atletas e treinadores
- `cloud/main.js` regenerado — publicar de novo no Back4App

---

### 2026-10-01 — Ficha publica do time

- `getAmateurTeamPublicProfile` (`cloud/source/15-amateur-teams.js`): foto do presidente, torcedores (`_User.favoriteAmateurTeam` = nome do time), invicto (sequencia V/E ate a derrota, ate 200 confrontos), ultima derrota, atletas do elenco e treinadores com aproveitamento `(V*3+E)/(jogos*3)`
- Tela `team-profile`: escudo, presidente, fundacao, torcedores, invicto, listas e data nos ultimos confrontos. Data tambem no card do desafio
- `cloud/main.js` regenerado — **publicar no Back4App**

---

### 2026-09-29 — Lote correcoes (baloes, treinador, times, CPF, busca, mural)

- **Baloes "?":** X com `color="medium"` + botao "Fechar" com texto (`help-balloon`, `app-screen-help`, `mural-share-button`); X sumia na paleta preta (herdava primary). Estilos `ion-popover .balloon-*` em `global.scss`
- **Mural:** texto "Calculando Rankings, aguarde..." no spinner (`mural.page.html`)
- **CPF duplicado:** `duplicateValueMessage()` em `parse-error.util.ts` (+ `i18n.translateError`); codigo 137 e reutilizado por varias regras — nao mapear tudo para apelido
- **Busca:** segmento Eventos/Perfis/Times movido para `ion-header` (antes ficava sob a user-bar)
- **Top 10 Treinadores vazio:** treinador contratado sem `teamSide`; `resolveCoachTeamSideForStats` em `17-team-match-stats.js` (convite aceito / presidente que convidou). Hiring panel exige lado para coach em `team_match`; `registerFromInvitation` salva `teamSide` para qualquer papel. Ranking usa resultados, nao votos
- **Ficha do time zerada:** `15-amateur-teams.js` contava so `isFinished`; agora `loadCountedTeamMatchScore` (encerrado ou realizado com placar). V/E/D pt-BR (`core/utils/team-match-result.util.ts`), "?" `team.stats.help`, botao "Ver ficha do time" no desafio
- **Painel do treinador (confronto):** nomes do evento, edita so o proprio lado (`14-support-roles.js` `resolveCoachTeamMatchContext`)
- **Cadastro de time:** `app-birth-date-picker` na fundacao, `app-address-form` no local (novo campo `homeVenueAddress` salvo pelo cliente), uniforme so via botao
- **Site:** 42 prints `public/guia/p*.jpeg` (commit `6ecb35c`); faltam 40-48, 52, 56-59, 69, 70
- `cloud/main.js` regenerado (20442 linhas) — **publicar no Back4App**

### 2026-09-28 — Plano pending_items_batch (app + site)

- **Rota:** `team/form` antes de `team/:id` em `app-routing.module.ts` (Perfil/Desafio/Confronto abrem formulario)
- **iOS:** `docs/DEEP-LINKS-APP-LINKS.md` — AASA publicado, entitlements no CI; falta capability Associated Domains no App ID (usuario)
- **i18n:** 56 chaves `screen.help.*` + `mural.app.help` / peladas / confrontos em en-GB e es-ES
- **Site (`controledebolasite`):** guia cap. 01–09 revisados + novos 11–15; commit `90ed9ee` em master (Cloudflare)
- **Manual prints:** capitulos usam `{/* print NN */}` onde nao ha JPEG em `public/guia/` (lista `docs/MANUAL-SCREENSHOTS-PEDIDOS.md`)
- **Pendente usuario:** publicar `cloud/main.js` (fix triplicacao mural evento confronto); screenshots 21–71; Apple Associated Domains

### 2026-09-27 — Botao X nos baloes "?" + redes sociais

- X (`close-outline`) no cabecalho dos 3 baloes: `help-balloon`, `mural-share-button` (regra do card), `app-screen-help`; dismiss dispara `didDismiss` (para o TTS)
- `core/config/social-links.config.ts` (`SOCIAL_LINKS`) -> Sobre > Redes sociais. Nova rede = novo item na lista (site: `controledebolasite/src/config/social.ts`)

### 2026-09-27 — Botao "?" de ajuda em todas as telas

- Componente `app-help-balloon` (`shared/components/help-balloon/`): "?" + popover + Ouvir/Parar (`MuralRuleSpeechService`); some se a chave nao tiver texto
- `core/config/screen-help.config.ts`: `resolveScreenHelpKey(url)` -> `screen.help.<pasta-da-pagina>` (53 chaves, sem splash)
- `user-bar`: "?" e o 1o botao da 1a faixa (nunca oculto pela linha de bandeiras/cores); apelido encolhe com reticencias
- 12 paginas sem user-bar recebem o "?" na toolbar (about, login, register, onboarding, profile-setup, profile-view, etc.)
- Textos so em pt-BR (en/es caem no pt-BR). Botoes "Ajuda" antigos de Peladas/Confrontos/Mural mantidos
- **Gotcha:** nova pagina => adicionar rota em `screen-help.config.ts` e texto `screen.help.<pasta>` no pt-BR

### 2026-09-27 — Mural do Evento: botao "?" (pelada e confronto)

- `MuralShareContext.eventKind` (`pelada`|`confronto`) preenchido em `MuralShareService.buildContextForEvent`
- `mural-share-button.ruleText`: scope `event` resolve `mural.rule.<card>.evento_<kind>` -> `.evento`; scope `pelada` sem "?"
- Novos `ruleKey`: `eventMedia`, `top10` (event-mural page), `supportOps`, `palpites` (prediction-rankings)
- **Corrigido:** mural do evento confronto triplicava soma de notas (Craque/Juiz/Top 10). `mapMuralVoteRowsForScope` pula `attachTeamMatchVoteWeights` e `mapPerformanceRowsForMural` nao multiplica score quando `scope === 'event'` (peso 3x so em escopos multi-evento). `cloud/main.js` regenerado — **publicar no Back4App**

### 2026-09-27 — Mural do App: botao "?" com regra de calculo + ouvir (TTS)

- **Componente:** `app-mural-share-button` ganhou `@Input() ruleKey`; "?" + `ion-popover` so em `scope === 'app'`; fica em `.mural-share-exclude` (fora do PNG)
- **Textos:** i18n `mural.rule.<card>.<geral|peladas|confrontos>` com fallback `.default` (pt-BR/en-GB/es-ES); midia usa `mural.rule.media.<video|radio|journal>`
- **TTS:** `mural-rule-speech.service.ts` — `@capacitor-community/text-to-speech@8.0.2` via import dinamico; web usa `speechSynthesis`; para ao fechar popover
- **Cards:** highlights (craque, goleador, goleiro, time amado, promessa, master, juiz), app-feed (atletas, times, treinadores, apoio, palpites), Explorar (localizacao, desempenho, top local, midia, torcida). Aniversariantes nao aparece no mural do App
- **Gotcha:** ao mudar regra de ranking em `07-mural.js`/`mural-highlights.service.ts`, atualizar o texto `mural.rule.*` correspondente

### 2026-09-26 — Confronto: atleta na contratacao + mural GERAL 3x so no sort + nota arbitro

- **Hiring:** `hireableRolesForPanel` inclui `athlete` para presidente adversario; `createTeamMatchAthleteInvitation` no hiring panel; `teamSide` travado no lado do presidente
- **Mural GERAL:** peso 3x so em sort (`weightedGoals`/`rankingScore`); cards mostram gols/pts/votos reais (`totalScore` raw)
- **Placar:** `getTeamMatchMatchdaySummary` le `MuralVote` por `scope`/`scopeId` (+ fallback invitation)
- **Deploy:** `build:cloud` gerado (`cloud/main.js` ~20319 linhas) — **publicar no Back4App**; app build `2026.09.26.0178` (APK: conectar Samsung e `npm run install:android`)
- **Smoke:** presidente adversario ve Atleta em Negociacao; GERAL Messi 6 gols (nao 18); placar arbitro com Nota

### 2026-09-25 — Top 10 Atletas por nota + share escudo (sibling)

- **Sort:** Cloud `athleteDisplayNote` + client `athleteEntries()` — ordem = badge (averageScore)
- **Share:** img irmão antes de `app-team-shield` + `visibility:hidden` no host; resolve Cloud por nome
- **Perfis:** `buildMuralParticipantProfile` + `getMuralParticipantProfiles` lê FanProfile; reforço backfill Master/GK
- **Deploy:** `build:cloud` gerado; **publicar `cloud/main.js` no Back4App**; APK `2026.09.25.0177` no SM-A376B
- **Smoke:** Top 10 Atletas (1º = maior nota badge); share Melhor Goleiro / Time amado / Master (+ regressão Craque/Goleador/Promessa)

### 2026-09-25 — Share escudo: paridade com Craque/Goleador

- **Dados:** `ensureProfiles` + FanProfile; `backfillHighlightFavoriteProTeams` em Melhor Goleiro / Promessa / Master
- **Markup:** Time mais amado = `span.showcase-team[data-pro-team]` + `team-shield sm`; Promessa e Master em **dois** `ion-card`
- **Share:** `scrollIntoView` + `inlineProTeamShieldsInPlace` (escreve PNG no `img.team-shield`, sem exclude do host)
- **Smoke:** Craque, Goleador, Melhor Goleiro, Time amado, Promessa, Master

### 2026-09-25 — Share escudo: crash Promessa/Master + Goleiro/Time amado

- **Causa crash Promessa/Master:** `data-prefetched-shield` + `favoriteProTeamShieldUrl` com data URL base64 no DOM → html-to-image OOM/`toPng` falha
- **Causa escudo ausente:** `mural-share-exclude` no `app-team-shield` pai excluía o img injetado filho do PNG
- **Fix:** remove enrich/prefetched data URLs; inject resolve só por nome no share; não exclude o host; captura degrada sem re-prepare aninhado; backfill `favoriteProTeam` no goleiro
- **Cloud:** `build:cloud` (batch 24) — **publicar `cloud/main.js`**
- **Smoke:** Melhor Goleiro, Time mais amado, Promessa e Master (sem erro + escudos)

### 2026-09-24 — Share escudo: pré-busca data URL + perfis GK/Master

- **`mural-highlights.service.ts`:** `enrichHighlightsProTeamShields` via Cloud `resolveTeamShieldImageBase64`; `favoriteProTeamShieldUrl` / `timeMaisAmado.shieldUrl`; fix merge `collectAthleteProfiles` (não apagar `favoriteProTeam` do participante); `ensureProfilesForUserIds` lê time do coração do User
- **UI:** `app-team-shield` `[prefetchedShieldUrl]`; `data-prefetched-shield` no share inject
- **Build:** release **2026.09.24.0173** no Samsung
- **Smoke:** Melhor Goleiro, Time mais amado, Master no card Promessa e Master

### 2026-09-24 — Mural App: share escudo/avatar + "Há: …" no destaque

- **Share (`mural-share.service.ts`):** imagens via Cloud `fetchShareImagesAsDataUrls` + `resolveTeamShieldImageBase64` (evita CORS no WebView); raster SVG→PNG; waits reduzidos; Time mais amado `data-pro-team`
- **Tenure:** Cloud `07b-mural-highlight-tenure.js` — classe `MuralHighlightTenure`, `syncMuralHighlightTenures`, `configureMuralHighlightTenurePermissions`; cliente `formatHighlightTenure` + merge em `mural-highlights.service` por bucket (`merged`/`pelada`/`team_match`)
- **Deploy:** publicar `cloud/main.js` (~20063 linhas) + rodar `configureMuralHighlightTenurePermissions` (Master Key); build app `2026.09.24.0162`
- **Smoke:** compartilhar PNG Craque/Goleador/Goleiro/Time amado/Promessa/Master no Samsung release; conferir linha tenure após deploy Cloud

### 2026-09-23 — Top 10 Times/Treinadores + Ajuda + share escudo

- **Cloud `17-team-match-stats.js`:** confrontos contabilizados com sumula (`ready`) mesmo sem `isFinished`; enrich escudo/presidente/sede; empates no top; treinador com idade e qtd times
- **UI:** botão **Ajuda** com rótulo na toolbar; cards detalhados Top Times/Treinadores; fallback `teamRankFallback` no mural
- **Share:** `favoriteProTeamShieldUrl` + espera de imagens antes do PNG (Craque/Goleador e demais showcase)
- **Deploy:** publicar `cloud/main.js` (~19913 linhas); build app `2026.09.23.0157`

### 2026-09-23 — UX Ajuda + correções Mural Geral

- **UI:** `app-screen-help` (popover) em Mural App, Peladas, Confrontos; textos longos removidos das telas; botão **Entrar** nos cards (mesmo efeito do toque); confrontos: **Marcar novo confronto/jogo**
- **Mural:** label **Posição** no showcase; highlights com bucket não zeram mais Promessa/Master/Juiz/Time amado; fallback `getMuralTeamMatchDashboard` (`topTeams`/`topCoaches`) + `enrichDashboardTeamRanks`
- **Share:** `mural-share.service` inline de imagens remotas antes do PNG (Craque/Goleador + demais cards)
- **Cloud:** `17-team-match-stats.js` — dashboard com tops; **Deploy:** `npm run build:cloud` + publicar `cloud/main.js`
- **Build OK:** release `2026.09.23.0155`

### 2026-09-22 — Mural App: Geral / Peladas / Confrontos

- **Cloud `07-mural.js`:** `getMuralAppDashboard` → `buckets` (merged/pelada/team_match), goleador 3x na merged, palpites filtrados, desempate idade; papéis `fan`/`gatekeeper` em `MURAL_TARGET_ROLES`
- **Cloud `17-team-match-stats.js`:** `buildTopTeamsByMatchPoints`, `buildTopCoachesByMatchPoints`
- **UI:** `app-mural-app-feed`, tab segment 3 vias, acordeões Profissionais + Explorar; share `appMuralVariant`
- **Deploy:** `npm run build:cloud` + publicar `cloud/main.js`

### 2026-09-22 — Reportagem, confrontos UI, inbox contratacao

- **Cloud `12-event-media.js`:** `publishEventJournalReportage` — avatar/URL robustos, foto http(s), push `event_journal_reportage` para confirmados
- **Cloud `16-match-challenge.js`:** `getTeamMatchMatchdaySummary` — escudos + `teamName` por goleador
- **UI:** `app-team-match-headline` (nome + escudo + placar); hints confrontos/scroll; placar com time do artilheiro
- **Inbox:** secao "Contratacoes confirmadas" + badge e-mail; card removido no painel participantes (contratados)
- **Deploy:** republicar `cloud/main.js`

### 2026-09-21 — Sumula confronto: regras 01.0–01.4

- **01.0** Confronto: `getRefereeSumulaBoard` consulta para qualquer usuario logado; `canEdit` so arbitro confirmado na janela `sumula*` e `!isFinished`. Tile no event-detail aberto a todos em `team_match`
- **01.1/01.2** Campo `goalsConceded` (`refereeGoalsConceded`) na sumula do goleiro; validacao soma sofridos <= gols adversario; placar = so gols marcados
- **01.3** `buildPerformanceTopEntries(goals)` usa `resolveEffectiveGoalsForCounting` (referee ao salvar)
- **01.4** Mural goleador: empate → um card por atleta (`pickAllTiedWithLabel` / listas)
- **Deploy:** republicar `cloud/main.js`

### 2026-09-21 — Sumula confronto: ordem por time + placar

- Cloud `getRefereeSumulaBoard`: atletas ordenados home→away; retorna `eventType`, nomes dos times e `homeScore`/`awayScore` = soma `refereeGoals` por `teamSide`
- `buildEventActualPredictionResults` / matchday: placar do confronto so pelos gols do arbitro
- UI `event-sumula`: placar vivo + secoes Mandante/Visitante
- Modelo/servico: `teamSide`, `teamName`, scores no board
- **Deploy:** republicar `cloud/main.js` no Back4App

### 2026-09-21 — 10 ajustes confrontos/peladas/mural/sumula

- Idade: `calcAgeFromBirthDate` aceita Date/string; fallback idade no cliente em `toRegistrationListItem`
- Loop VOLTAR: `event-detail.goBack` com `replaceUrl: true` (evita empilhar evento↔pelada)
- Hiring: formulario do convite acima da lista de enviados + scroll ao selecionar candidato
- Confrontos: escudos `homeTeamShieldUrl`/`awayTeamShieldUrl` no feed + UI
- Label **Media CB (Controle de Bola)** no painel de participantes
- Peladas: `avgParticipantsPerEvent` no Cloud `listPeladasForFeed`
- FE→DF no mural (Cloud + cliente)
- Top 10 Atletas/Goleiros: badge = media 0–10 (`averageScore`)
- Header bandeiras/tema so em `/tabs/peladas`
- Sumula: edicao apos `endTime` se janela aberta e `!isFinished` (Cloud + `isSumulaEditOpen`)
- **Deploy:** republicar `cloud/main.js`

### 2026-09-17 — Plano confrontos: participantes, arbitro, V/E/D, mural Confrontos

- **Item 0:** `sortTeamMatchParticipants` no cliente + agrupamento Mandante/Visitante no painel de participantes
- **Item 1:** labels taxa atleta em `athlete-profile-fields`
- **Item 2:** Cloud `createTeamMatchRefereeHiringInvitation` / `respond` / `list`; aprovacao presidente adversario; pagamento `free|split_50|home_pays`; inbox Entrada/Saida; hiring panel + `canManageTeamMatchHiring`
- **Item 3:** Cloud `17-team-match-stats.js` (`getUserTeamMatchRecord`, `getPresidentTeamMatchRecord`, `getAmateurTeamMatchRecord`, `getMuralTeamMatchDashboard`); perfis atleta/coach/presidente/time com V/E/D/%
- **Item 4:** Mural App segmento Geral | Confrontos + `app-mural-confrontos-panel` + `mural.service.loadTeamMatchDashboard`
- **Deploy:** `npm run build:cloud` (21 modulos) + publicar `cloud/main.js`; smoke: inbox arbitro, aba Confrontos, ordem participantes

### 2026-09-17 — Convocacao conflito, indicadores 3m, mural Pelada|Confronto, participantes, GK

- Convite cruzado: `createTeamMatchInvitation` filtra por `teamSide`; soft-warn agenda (`includePending`) + mesmo evento outro lado; aceite resolve conflitos / cancela outro lado
- Perfil atleta: Cloud `getAthleteActivityIndicators` (ultimos 3 meses) na aba info
- Mural App: Goleadores/Craque/Melhor goleiro + Top10 Atletas/Goleiros em colunas Pelada | Confrontos (`rankingsPelada`/`TeamMatch`, `voteAggregates*` , `peladaGoals`/`teamMatchGoals` sem peso 3x nos gols)
- Participantes `team_match`: `sortTeamMatchRegistrationRows` apos enrich (home → away → apelido)
- Alerta GK confronto: Cloud `getTeamMatchGoalkeeperAlerts` para presidente/treinador do lado; UI sem CTAs de pelada
- **Arquivos:** `09-events-*`, `16-match-challenge`, `11-profiles-search`, `07-mural`, convocation-panel, inbox, athlete-profile-view, mural*, event-detail
- **Deploy:** republicar `cloud/main.js`

### 2026-09-16 — Participantes, convocacao, mural 3x, CPF

- Participantes (admin/publico): `age`, `appAverageScore` (media ponderada app), `teamName` via `enrichEventRegistrationListRows`
- Confronto: card **Convocacao** (`event-detail-convocation-panel`) — add/remove atleta; `athleteConvocationBy` president|coach; Cloud `createTeamMatchAthleteInvitation` / `removeTeamMatchAthleteConvocation` / `setTeamMatchAthleteConvocationBy`
- Mural: votos e performance de `team_match` pesam **3x** (`07-mural.js`)
- Cadastro: CPF obrigatorio + unico (`registerUser` / `assertContactAvailable`); mensagem orienta login/recuperar senha
- **Arquivos:** `09-events-*`, `16-match-challenge`, `07-mural`, `04-auth-signup`, `02-core`, `event-detail`, `register`, `registration.service`
- **Deploy:** republicar `cloud/main.js`

### 2026-09-15 — Pagamento so se houve valor na convocacao

- Label verde do participante: texto de liberacao de pagamento so se `contractOfferedAmount > 0` (fallback: `RefereeInvitation.offeredAmount`)
- Aceite de convite grava `contractOfferedAmount`; join request grava 0
- Inbox: mensagem de pagamento so quando `offeredAmount > 0`

### 2026-09-15 — Confronto ≠ pelada; admin = mandante; aceite ida/volta

- Causa da "Pelada Legada": migracao legada anexava eventos sem `pelada` (incl. `team_match`) — agora exclui confrontos e desanexa pointer
- Cloud `repairTeamMatchOwnership`: unset pelada + admin/ACL = presidente do `homeTeam` (por perna)
- `goBack` de confronto → `/tabs/events` (fim do loop detalhe ↔ Pelada Legada)
- Ida: admin = presidente mandante; volta: admin = presidente do mandante da volta (desafiado)
- Desafio `hasReturnLeg`; no aceite o desafiado informa `returnChallengeConditions`
- Removido tipo `team_match` de `event-create` (pelada)
- **Deploy:** republicar `cloud/main.js`

### 2026-09-15 — Condicoes privadas + atletas nao convocados

- `getTeamMatchMatchdaySummary`: `challengeConditions` so para presidentes (ou admin do evento)
- Flags `homeAcceptsUninvitedAthletes` / `awayAcceptsUninvitedAthletes` (toggle por presidente no detalhe)
- Classe `TeamMatchJoinRequest` + Cloud `requestTeamMatchParticipation` / `respondTeamMatchParticipation` / `listMyTeamMatchJoinRequests` / `setTeamMatchAcceptsUninvitedAthletes`
- CTA confrontos: "Solicitar participacao" (sem inscricao aberta de atleta); inbox Entrada/Saida + ver perfil; push `team_match_join_*`
- beforeSave `EventRegistration`: bloqueia atleta em `team_match` sem `invitedByContract` (exceto master)
- **Arquivos:** `16-match-challenge.js`, `10-pelada.js`, `event-detail`, `inbox`, `team-match-join-request.service.ts`, `registration.service.ts`
- **Deploy:** republicar `cloud/main.js`

### 2026-09-15 — Desafio com data/local + convocacao

- Desafio exige `proposedStart/End/Address`; Cloud `assertTeamsFreeForProposedMatch` no envio e no aceite
- Convocacao: perfil atleta + valor opcional (`matchRate` / `athleteInvites`); avatar do presidente no convite
- Convocacao ida+volta: um convite por data; titulo na inbox distingue Ida/Volta
- Aceite de convite: `checkInviteeScheduleConflict` antes de marcar accepted
- Feed publico de confrontos (proximidade) mantido

### 2026-09-15 — Confrontos publicos e volta

- **Arquivos:** `09-events-registrations.js`, `event.service.ts`, `events.page.*`, `event.model.ts`
- Feed `listTeamMatchesForFeed` (todos os usuarios); aba Confrontos ordena por proximidade + badge Proximo
- Busca de eventos ordena por proximidade; `team_match` tambem filtra por nome dos times
- Ida+volta: `returnEventId` no desafio; `attachReturnLegsForTeamMatches` no listMy; volta grava matchChallenge/conditions
- **Deploy:** republicar `cloud/main.js`

### 2026-09-15 — Desafio/confronto: inbox e lista

- **Arquivos:** `16-match-challenge.js`, `09-events-registrations.js`, `inbox.page.*`, `desafio-create`, `match-challenge.service.ts`, `referee-invitation.service.ts`, `user-bar`
- **0:** `challengeConditions` no `MatchChallenge` (envio no desafio; exibido na entrada; prefill em `confronto-create`; fallback no `createTeamMatch`)
- **1–2:** Inbox com segmento Entrada/Saida; desafios enviados pendentes/respondidos na Saida; badge soma convites + desafios pendentes + remarcacoes
- **3:** `listMyTeamMatches` usa pointers de time + merge via `MatchChallenge.eventId` (presidente desafiado)
- **Deploy:** publicar `cloud/main.js` gerado (build 2026.09.15.0118+)

---

## Mapa rapido — 13 perfis → superficies

| # | Papel | Codigo | Paginas / paineis principais | Servicos / Cloud |
|---|-------|--------|------------------------------|------------------|
| 01 | Atleta | `athlete` | `event-register`, `event-detail`, `event-team-split`, `event-mural`, `athlete-profile-*` | `registration`, `event`, `09-events-*` |
| 02 | Juiz | `referee` | `event-sumula`, inbox convite, hiring auxiliares | `referee-sumula`, `referee-invitation`, `08-*` |
| 03 | Scout / Mesario | `scout` | `event-scout-apontamento`, hiring auxiliares | `scout-apontamento`, `08-*` |
| 04 | Jornalista | `journalist` | `event-journalist-journal`, mural media jornal | `12-event-media` |
| 05 | Cinegrafista | `cameraman` | `event-cameraman-coverage`, mural media video | `12-event-media`, hiring |
| 06 | Narrador | `narrator` | `event-narrator-radio`, mural media radio | `12-event-media` |
| 07 | Treinador | `coach` | `event-coach-board` | `support-role-tools`, `14-support-roles` |
| 08 | Preparador Fisico | `physical_trainer` | `event-physical-trainer` | `support-role-tools`, `14-*` |
| 09 | Massagista | `masseur` | `event-masseur-treatments` | `support-role-tools`, `14-*` |
| 10 | Roupeiro | `kitman` | `material-inventory`, painel material em `event-detail` | `material-inventory`, `13-material` |
| 11 | Gandula | `gandula` | inscricao/chegada; apoio em campo (event-detail) | `registration`, `09-*` |
| 12 | Porteiro | `gatekeeper` | `event-gate-scan`, `event-gate-entries` | `event-gate-ticket`, `06-gate-tickets` |
| 13 | Torcedor | `fan` | `event-predictions`, `event-fan-checkin`, mural | `08-*` palpites, `14-*` check-in |

Rotas: `src/app/app-routing.module.ts`. Labels: `src/app/core/models/profile-role.model.ts`.

---

## Gotchas recorrentes (nao redescobrir)

1. Paginas Ionic cacheadas → recarregar em `ionViewWillEnter` + `cdr.markForCheck()` (OnPush).
2. `isEffectivelyConfirmed` define ingresso QR, votacao e limite de atletas (client + Cloud `09`).
3. Cloud Code: editar so `cloud/source/` → `npm run build:cloud` → publicar `cloud/main.js`.
4. Listas admin com ACL → preferir Cloud Function (master key no servidor).
5. Juiz entra so via convite (`RefereeInvitation`), nao inscricao aberta tipica.
6. Workspace atual **sem pasta `.git`** (2026-07-20) — backup por arquivo zip em `D:\Ita\git\backups\`.

---

## Backups conhecidos

| Data | Artefato | Notas |
|------|----------|-------|
| 2026-07-20 | `D:\Ita\git\backups\minhapelada-2026-07-20-pre-audit.zip` (~11 MB) | Snapshot pre auditoria: src, cloud, docs, scripts, android (sem builds), configs |

---

## Auditorias / sessoes

### 2026-09-14 — Remarcacao bilateral de confronto

- `rescheduleTeamMatch` grava proposta pendente; outro presidente aceita/recusa (`respondTeamMatchReschedule`).
- Inbox + detalhe do evento; push `team_match_reschedule_request` / `_response`.
- Sem presidente adversario: aplica na hora (comportamento anterior).

### 2026-09-14 — P2 varios times + historico na Busca

- Cap 5 times/presidente; `listMyAmateurTeams`; `createMatchChallenge` exige `challengerTeamId`.
- team-form lista/edicao; perfil “Meus times”; desafio com select do desafiante.
- Busca segment **Times** + Cloud `listAmateurTeamMatchHistory`.
- Remarcacao bilateral (P2 item 3) ainda nao implementada.

### 2026-09-14 — Push elenco + agenda confronto

- `collectTeamMatchNotifyUserIds` (elenco, presidentes, confirmados, contratados aceitos).
- Cloud `cancelTeamMatch` / `rescheduleTeamMatch`; card **Agenda do confronto** no detalhe.
- Push cancel/remarcacao inclui motivo (`lastScheduleChangeReason`).

### 2026-09-14 — Desafio + elenco + UX wizard/foto

- Wizard: passo atleta nao avanca ate salvar; overlay pausado em `/athlete-profile/form`.
- Image picker: ActionSheet i18n (sem `CameraSource.Prompt` em ingles).
- Team: fundacao, escudo, sede, descricao, venue; edicao; elenco `AmateurTeamMembership`; media idade em `listAmateurTeamsForLegend`.
- `MatchChallenge` antes de `createTeamMatch`; inbox aceitar/recusar; `/desafio-create`, `/team/:id`.
- Event detail: placar/gols/arbitro via `getTeamMatchMatchdaySummary`.
- Publicar `cloud/main.js` (modulos 15 e 16).

### 2026-09-12 — Screenshots cap. 09 (Push) integrados

- Recebidos de `D:\Ita\Projetos\Minha_Pelada_Controle_de_Bola\imagens\Manual`:
  - `26-menu-notificacoes.jpeg` (menu com toggle ativo)
  - `27-bandeja-push.jpeg` (aviso real na bandeja do Android)
  - `28-notificar-participantes.jpeg` (opcao com sino no detalhe do evento)
  - `28-2-notificar-participantes.jpeg` (modal de envio de mensagem)
  - `29-card-envio-push.jpeg` (card de confirmacao do envio ao criar evento)
- Copiados para `controledebolasite/public/guia/` e referenciados em `09-notificacoes.mdx`.
- Build do site validado sem erros (`npm run build`).

### 2026-09-12 — Notificar participantes sumia

- Tile so aparecia com `confirmedParticipants.length > 0`; grade some ao abrir Configuracoes/Participantes.
- Agora: botao fixo abaixo do resumo + tile sempre para admin + atalho em Configuracoes. Sem confirmados, explica em alerta.

### 2026-09-12 — Confrontos na barra + Buscar

- Buscar: `ion-segment` Eventos/Perfis em toolbar **dentro do content** (`search.page.html` + `.search-segment-bar`). Nao colocar segundo `ion-header` nas abas.
- Aba **Confrontos** em `tabs.page.html` (`/tabs/events`). Criar: `/confronto-create`. Cloud `createTeamMatch` / `listMyTeamMatches` / `listTeamMatchInboxNotices`. Publicar `main.js`.
- Mandante pode cadastrar time na hora (`returnUrl`). Visitante so pesquisa. Ida/volta + convocacao de atletas do mandante.
- Manual site: `controledebolasite/src/content/guia/10-confrontos.mdx`. Push ainda precisa dos prints 26–28.

### 2026-09-11 — P0 confrontos (times no Event)

- `Event.homeTeam`/`awayTeam` pointers + nomes. Inscricao/convite/admin: `teamSide`.
- Criar evento: picker `listAmateurTeamsForLegend`. Split de palpite/sumula usa `teamSide` (metade da lista so se ninguem tiver lado).
- Convocacao de atleta: hiring panel + inbox. Cloud `setEventRegistrationTeamSide`. Publicar `main.js`.
- P1 (elenco, proposta entre presidentes) ainda nao.

### 2026-09-11 — Push ok; lendas; confrontos (auditoria)

- Usuario confirmou push (menu + criar evento + card de aparelhos/pessoas). Removido **Testar notificacao** do menu. `sendTestPushToSelf` fica na Cloud so para diagnostico.
- Lendas: busca sem acento; hub/widget dizem “ja existe, use a lista” ou “cadastre nova”; Cloud recusa nome/apelido duplicado. Publicar `05-legends.js`.
- Confrontos: **nao ha fluxo de primeira classe**. `team_match` e evento de pelada com nomes string. Plano: `docs/PLANO-CONFRONTOS-TIMES.md` (reusar Event/inbox/mural; P0 pointer AmateurTeam). Nao implementar P1 sem combinado.
- Manual site cap. 09: prints `26-menu-notificacoes.jpeg` e `27-bandeja-push.jpeg`.

### 2026-09-11 — itacolomy nao recebeu push de evento novo (Uniao)

- Causa mais provavel: Cloud publicado ainda com `isNew()` (afterSave nunca disparava). Segundo risco: publico so de inscricoes antigas; `request.original` truthy no create.
- Agora: publico = socios ativos + inscricoes da pelada; create = sem `original.id`; app chama `notifyNewPeladaEventCreated`; flag `pushNewEventSentAt`. Diagnostico: `diagnoseNewPeladaEventPush`.
- Precisa publicar `cloud/main.js`. O aparelho do **admin que cria** o evento precisa da build nova so para o disparo explicito; o afterSave vale apos o publish.

### 2026-09-11 — Push + botao tapado na barra do Android

- `new_pelada_event` nao disparava: `afterSave` usava `isNew()` (sempre false apos save). Agora create = `!request.original`. Publicar `cloud/main.js`.
- Job `sendEventRemindersTwoHoursJob` continua dependendo de agendamento no Back4App (10–15 min).
- Samsung: `html.native-android` + `--app-bottom-inset` 56px em content/footer/tab-bar. `StatusBar.setOverlaysWebView(false)`.
- Manual: `controledebolasite` cap. 09. Faltam prints `26-menu-notificacoes`, `27-bandeja-push`, `28-notificar-participantes`.

### 2026-09-11 — Biometria falhava apos Sair do App

- Causa: o botao so reaproveitava a sessao Parse. `logout()` → `clearLocalSession()` apagava o token; o flag `biometric_enabled` sozinho nao reloga.
- Agora o aparelho guarda identificador+senha em `biometric_creds` (Ionic Storage). Logout nao apaga isso. Login mostra imagem da digital (`assets/icon/fingerprint.svg`). Menu **Cadastrar biometria**.
- Site Download: botoes Google Play (teste interno) e App Store (`id6801505260`) em `controledebolasite/src/pages/download.astro`.

### 2026-09-10 — PELADA DO UNIAO so mostrava evento com inscricao aberta

- `eventService.listForPelada` buscava so `endTime >= agora` + passados em que o usuario estava inscrito. Narrador/jornalista sem inscricao antiga via so o jogo aberto.
- Agora a aba Eventos da pelada lista todos. O feed (`listForFeed`) continua upcoming + participados.

### 2026-09-10 — Contato + SMTP sem env vars

- Charles: nao da para credencial de e-mail em Environment Variables. SMTP passa a ser a classe `MailSettings` (1 objeto, CLP so master). Cloud `configureMailSettingsClassPermissions`.
- Formularios `/contact/feedback` → contato@controledebola.com.br e `/contact/support` → suporte@controledebola.com.br (nome/apelido so leitura).
- Reset de senha usa o mesmo `sendAppMail`. Publicar `main.js` + criar o objeto MailSettings.

### 2026-09-10 — Reset de senha nao chegava no Hotmail

- Causa: `Parse.User.requestPasswordReset` depende do `emailAdapter` do suporte; o app fingia sucesso e o e-mail nao saia (Hotmail inbox/spam vazios).
- Fluxo novo: Cloud `requestPasswordResetEmail` + `confirmPasswordReset` (OTP 6 digitos, nodemailer, env `SMTP_*`). UI no login: codigo + senha nova.
- Header do login mostra `APP_RELEASE.label` para identificar a build.
- Publicar `cloud/main.js` e cadastrar `SMTP_HOST/PORT/USER/PASS/FROM` no Back4App — sem isso a Cloud falha de proposito. Doc: `docs/BACK4APP-ZOHO-SMTP.md`.

### 2026-09-09 — AAB 99 para Google Play

- Gerado `android/app/build/outputs/bundle/release/app-release.aab` (13.85 MB), `versionCode` 99 / `2026.09.09.0099`.
- IPA **nao** disparar agora: Apple ja rejeitou a 92 por screenshots; falta iPhone + TestFlight + 5 prints. Disparar `release-ipa` so apos o teste interno da Play neste codigo.

### 2026-09-09 — App Links: assetlinks.json no ar

- Site `controledebolasite` `731f9b4`: `public/.well-known/assetlinks.json` com SHA-256 da **upload key** (`64:A3:5D:86:...:89:5A`). Pacote `com.minhapelada.app`.
- AASA iOS **nao** publicado (placeholder `APPLE_TEAM_ID`).
- Falta SHA da **App signing key** da Play Console para APKs instalados pela Play.
- Manifesto do app ja tem `autoVerify` em `/app`, `/invite`, `/download`.

### 2026-09-09 — Pos-deploy: Sobre + landing /app

- Sobre: link **Manual de uso** → `https://controledebola.com/guia` (site ja tinha controledebola.com; "Em breve" e so redes sociais).
- Site: `/app`, `/invite` e `assetlinks.json` com SHA-256 da upload key. Falta SHA da Play App Signing e Team ID iOS.

### 2026-09-09 — Manual, Mural da pelada e inspect

- Site: prints em `controledebolasite/public/guia/`; MDX 01–06 ilustrados (mural evento 11–11-8 + **#12 mural da pelada**). Lista 1–20 completa.
- Pelada Mural: `ion-segment` no A37 nao dispara clique/ionChange (console vazio). Trocado por botoes HTML `.pelada-tab`.
- Inspect: `MainActivity` liga WebView debug so em `BuildConfig.DEBUG`. Doc `docs/ANDROID-CHROME-INSPECT.md` — nao se digita `com.minhapelada.app`. Print do usuario: so o SM-A376B, sem WebView (app fechado ou APK nao DEBUGGABLE).
- Charles: perguntou se o SMTP esta ok. Humano testa reset e responde o ticket (`docs/BACK4APP-ZOHO-SMTP.md`).

### 2026-09-09 — Login, Wizard por conta, mural e inspect

- Login: logo + **Controle de Bola** no header; "Entrar" no conteudo.
- Wizard: `wizard_tour_dismissed` / `offered` por `userId` (`app-storage.service.ts`). Troca de conta reseta `autoTried`. Card com X no header.
- Pelada Mural: `loadSegmentData` / `loadMural` com try/catch + `markForCheck`; `@for` com `?? []`.
- Chrome inspect no A37: APK **release** nao e debuggable. Usar `npm run install:android:debug` (app em primeiro plano → `chrome://inspect/#devices` → `com.minhapelada.app`). Repo GitHub permanece publico (Actions iOS gratis).

### 2026-09-09 — Alertas ilegíveis após paleta / Dark-Claro

- `ion-alert` e `ion-action-sheet` em `global.scss`: texto e botoes com contraste fixo por `data-surface` (nao usam o primary da paleta).
- Sair no menu: fecha `app-menu` antes do alerta. Cortina de tema: fecha o modal antes de perguntar.

### 2026-09-08 — Wizard sequencial (seguir / pular / fechar)

- `WizardTourService` + `app-wizard-tour` no `app.component`. Auto-abre so se o usuario nao fechou e nao tem pelada/socio/inscricao/time alem do perfil.
- Menu **Usar o Wizard** (`menu.wizard`) reabre do passo 1. Dicas de pagina (`app-coach-hint`) ficam ocultas; o cartao da home Peladas deixou de ser permanente.

### 2026-09-08 — Logo, Sair no menu e fundo Dark/Claro

- Logo `assets/icon/logo_controle_de_bola.png` no `user-bar` antes do avatar. Icones: home, mail, hamburger. Sair so no `ion-menu` (`app.component`).
- Superficie `dark` padrao (`dark.class.css` + `ion-palette-dark`); chip Claro na cortina; persistencia `app_surface`. Hex de papel claro so em `theme-palette.model.ts`.

### 2026-09-08 — Header: bandeiras de idioma e seletor visual de tema

- `app-locale-flags` e `app-theme-picker` no SharedModule; confirmacao via `AlertController` antes de `I18nService.setLocale` / `ThemePaletteService.setPalette`.
- Segunda toolbar em `user-bar` (bandeiras + botao Tema). Perfil reutiliza os mesmos componentes (sem `ion-select`).
- Swatches hex so em `theme-palette.model.ts`. Sem Cloud Code.

### 2026-07-27 — Doc: rodar Cloud Functions no Back4App

- Criado `docs/BACK4APP-CLOUD-FUNCTIONS-CONSOLE.md`: API Console so tem REST/GraphQL/JS; `configure*` via **REST POST** `/functions/NOME` + Master Key.
- `configureEventMediaClassPermissions` ok em producao (criou 5 classes de midia). Javascript sem Master Key falha com "Faca login...".
- Links em `AGENTS.md`, guia e `EVENT-MEDIA.md`.

### 2026-07-26 — Video de melhores momentos + engajamento imprensa

- Cobertura do cinegrafista: pagina `event-cameraman-coverage` (upload video ≤5 min, titulo/descricao, sobrescreve no mural).
- Hub Imprensa: botao **Video**; views unicas, reacoes Facebook, 1 comentario/usuario.
- Narrador: descricao obrigatoria; jornalista/narrador/cinegrafista com engajamento no mural do evento.
- Tops por views no mural da pelada e do app (`getTopEventMedia` + `app-mural-media-top-card`).
- Cloud 12 + docs `EVENT-MEDIA.md`. Apos deploy: `configureEventMediaClassPermissions`.

### 2026-07-20 — Setup cache + plano de testes por perfil

- Criados: este cache, regra `.cursor/rules/agent-activity-cache.mdc`, `docs/PLANO-TESTES-PERFIS.md`.
- Backup zip da versao atual (sem `node_modules` / artefatos de build).
- Delegacao de 13 agents exploradores (um por perfil) para bugs/UX.
- Resultados consolidados: ver `docs/AUDITORIA-PERFIS-RESULTADOS.md` (apos agents).

---

### 2026-09-07 — App Store aprovada + refinamentos (ondas)

- iOS 1.0 **Pronto para distribuicao**. Icone generico na lista do Connect e metadado 1024 da ficha; PNG de marca em `ios-config/AppIcon.appiconset/AppIcon-1024.png` (humano: Informacoes do app).
- Plano: `docs/PLANO-REFINOS-POS-APP-STORE.md`. Reset: `passwordResetEnabled: true` + `docs/BACK4APP-ZOHO-SMTP.md`. PIX Inter: so memo (`docs/VIABILIDADE-PIX-INTER.md`), sem API.
- i18n `I18nService` + pipe `t` + JSON em `src/assets/i18n/` (pt-BR, es-ES, en-GB). Seletor em Perfil.
- Paletas: `ThemePaletteService` + `html[data-palette]` em `src/theme/variables.scss`. Persistencia em `AppStorageService`.
- Coach: `CoachService` na home Peladas; overlays `app-coach-hint` em pelada-form, event-create, team-split, mural, sumula, scout, lendas, inscricao, atleta. Menu Ajuda + Manual (`AppGuideService` → https://controledebola.com/guia).
- Screenshots do manual: `docs/MANUAL-SCREENSHOTS-PEDIDOS.md` (usuario envia). Sem Lottie/API Inter/Cloud nesta leva.
- Zoho: senha antiga revogada; senha nova enviada so ao Charles (2026-09-07). Sem segunda troca apos o teste, salvo vazamento. Aguardando Charles ligar o `emailAdapter`.
- Cloud Code SMTP: `cloud/package.json` publicado em Functions & Web Hosting (`backend.back4app.com/…/cloud_code`). Modulos `parse-mail-smtp-adapter` + `nodemailer`. Sem senha no repo.
- Apple recusou IPA `1.0.3` (90062/90186): trem 1.0.3 ja aprovado/fechado. Marketing no `package.json` agora **1.0.4**. No Connect: criar versao 1.0.4 e anexar o novo build.

### 2026-09-02 — Visibilidade do repo GitHub

- Remote: `https://github.com/itacolomymariano/controledebola` permanece **publico** de proposito: no plano Free, Actions em repo privado cobra minuto de **macos** (10x) e o `release-ipa` estouraria a cota.
- Nao tornar privado enquanto o CI iOS rodar neste repo, salvo se houver plano pago ou outro runner.
- Agents locais nao dependem da visibilidade. Nao commitar `environment.local.ts` nem keystores.

### 2026-09-01 — Rejeicao 2.3.3 (screenshots) + iPhone-only

- Apple reviu **1.0 (92)** no iPad Air 11" (M3). Recusou screenshots 6.5" e 13" (nao mostram o app em uso).
- Sem Mac/iPad: binario **iPhone-only** (`TARGETED_DEVICE_FAMILY = 1` em `scripts/apply-ios-review-config.js`). Connect deixa de exigir slot 13".
- Proximo IPA: **1.0.3 (93)**. Reenviar so com 5 prints reais do iPhone (Peladas, evento, Mural, Buscar, Perfil).
- No iPad o app abre em modo compatibilidade.

### 2026-08-31 — Archive IPA falha em IONCameraLib

- Causa: `xcodebuild archive` com `PROVISIONING_PROFILE=UUID` aplica o perfil App Store a todos os targets SPM. `IONCameraLib` (dependencia de `@capacitor/camera`) nao aceita perfil.
- Fix: nao passar `PROVISIONING_PROFILE` / `CODE_SIGN_STYLE=Manual` no comando; `scripts/apply-ios-app-target-signing.js` assina so o target App. Export continua no `ExportOptions.plist`.
- Reexecutar **novo** `release-ipa` (nao Re-run do job antigo).

### 2026-08-31 — Segunda rejeicao ainda na 1.0 (79)

- Apple reviu o **mesmo** Submission ID / binary 1.0 (79), nao a 1.0.1 (92).
- Ajustes para 1.0.2: endereco **obrigatorio** (eventos proximos + rankings locais, com texto na UI e justificativa a Apple); foto via `@capacitor/camera`; exclusao direto no Perfil.
- Reenvio: selecionar compilacao 1.0.2 na ficha; video nas Notes; icone 1024 na metadata.
- Procedimento: `docs/APP-STORE-REVIEW.md`.

### 2026-08-27 — Rejeicao App Store (1.0/79)

- Icones: `resources/icon.png` + `ios-config/AppIcon.appiconset`; CI `scripts/apply-ios-review-config.js`.
- Cadastro/Meus dados: e-mail obrigatorio; celular, nascimento e endereco opcionais (`registerUser`, `updateUserAccount`).
- Foto de perfil: textos de camera/galeria no Info.plist iOS; compressao HEIC sem crash.
- Exclusao permanente: UI em Perfil/Meus dados + Cloud `deleteMyAccount`.
- Procedimentos (screenshots iOS + video): `docs/APP-STORE-REVIEW.md`.
- Marketing version iOS: `package.json` `1.0.1`.

## Pendencias abertas

- [ ] Publicar `cloud/main.js` no Back4App (inclui `deleteMyAccount` e campos opcionais)
- [ ] App Store 2.3.3: IPA 1.0.3 iPhone-only + 5 screenshots reais do iPhone; so entao Submit
- [x] Actions `release-ipa` 1.0 (92) no TestFlight / revisao 01/09
- [x] Consolidar achados dos 13 agents → `docs/AUDITORIA-PERFIS-RESULTADOS.md`
- [x] Correcoes P0/P1 iniciais (porteiro, material, scout, juiz accept, midia, palpites, hiring remoto cameraman/narrador, CTAs gandula/cinegrafista)
- [ ] Publicar tambem Cloud pendente anterior (votacao por usuario, sumula periodo, PF pre-inicio, hiring search, etc.)
- [x] Voto por `_User` (nao por perfil): ballot atomico + agregacoes dedupe + midia sem re-voto
- [x] Sumula: edicao so no periodo juiz; consulta apos encerramento para qualquer perfil
- [x] PF: `savePhysicalTrainerSession` so antes de `startTime`
- [ ] P1 restantes: times so apos fim; massagista edit; material reload
- [ ] Avaliar restaurar historico git ou `git init` + remoto

### 2026-07-23 — Push "Notificar participantes" nao chegava

- Causa: Installation Android sem `pushType=gcm`; query de Push reutilizada apos `count`; feedback contava usuarios e nao aparelhos.
- Fix: `registerPushDevice` grava `pushType/GCMSenderId/userId`; query fresca no send; `backfillAndroidPushInstallations`; UI reporta `devicesMatched`.
- Apos publicar Cloud: rodar `backfillAndroidPushInstallations` no Back4App; participante deve abrir o app logado 1x.

### 2026-07-23 — Push: admin nao recebia no proprio aparelho

- Causa: `sendEventConfirmedParticipantNotification` excluía `user.id` (remetente) da lista; admin testando em si mesmo nunca via a notificação.
- Fix: incluir remetente se for confirmado; resolver Installations por `objectId` antes do `Parse.Push.send`; payload com `android_channel_id`; canal Capacitor `event_messages`.
- Diagnóstico: Cloud `diagnosePushForContact({ email|phone })` e `sendTestPushToSelf()`.

### 2026-07-23 — Push FCM v1 sem bandeja (9 aparelhos / alvo real nao recebe)

- Causa: adaptador `@parse/push-adapter` FCM v1 so monta `android.notification` se o payload tiver chave `notification`; so `alert`/`title` vira data-only e o Capacitor nao exibe na bandeja.
- Fix: `rawPayload` com `notification` + `android.notification.channelId` + `data` plano; toast em foreground; `diagnoseEventPushTargets`.
- Conferir no Back4App: Android Push com **Firebase Service Account** (FCM HTTP v1), nao so Server Key legada.

### 2026-07-23 — rawPayload estava no lugar errado

- Causa: `rawPayload` ia dentro de `data`; o adaptador so honra `rawPayload` no **topo** do `Parse.Push.send` (irmão de `where`).
- Fix: `Parse.Push.send({ where, rawPayload, data })`; UI reporta se itacolomy (`P7BjbL2z5G`) entrou no lote.

### 2026-07-23 — Gemini Firebase: canal + token test

- Confirma: precisa `notification` + `android.notification.channel_id` = canal Capacitor (`event_messages`).
- `diagnosePushForContact` com Master Key devolve `deviceToken` completo para teste no Firebase Console.
- Atenção: os “N aparelhos” hipotéticos nao provam que o FCM esta ok — so o Motorola real conta.

### 2026-07-23 — Push: token segue o aparelho logado

- Causa do “nao chega no Motorola”: itacolomy logado no Samsung — FCM entrega no Samsung (deep link OK).
- Cleanup: removido focus hardcoded itacolomy na UI; `registerPushDevice` grava `deviceModel`/`deviceLabel` para o diagnose distinguir aparelhos.

### 2026-07-24 — Push P0 engajamento conservador

- Doc: `docs/PUSH-NOTIFICATIONS.md` (inventário + princípios).
- P0: lembrete 2h (`sendEventRemindersTwoHoursJob`), convite/resposta hiring (`afterSave RefereeInvitation`), remarcação/cancelamento (`afterSave Event`).
- Agendar job no Back4App a cada 10–15 min após publicar Cloud.

### 2026-07-22 — Admin na lista + birth-date-picker restaurado

- Lista Peladas: flag "Voce e o Admin" (texto visivel; `isCurrentUserAdmin` preserva flag Cloud + adminId).
- Meus dados: restaurado `app-birth-date-picker` (regressao `type="date"`). Docs: `docs/UI-DATAS-NASCIMENTO.md`, regra Cursor `birth-date-picker.mdc`, AGENTS.md.

### 2026-07-22 — Time amador em Meus dados + Voltar

- `suggestFavoritePeladaTeams`: prioriza `AmateurTeam` com varredura ate 500 (antes so primeiros 20 sem filtro util).
- Meus dados (`account-edit`): botao **Voltar** no header e no rodape.

### 2026-07-22 — Voto usuario / sumula periodo / PF pre-inicio

- Cloud `submitEventMuralBallot` + voto so com `isEffectivelyConfirmed`; rankings/agregados dedupe por `voterId`.
- `getFavoriteProTeamStats` ja contava por usuario; midia: 1 voto por usuario/categoria.
- Sumula: `canEdit` = juiz + janela `sumulaOpensAt/ClosesAt` + evento nao encerrado; tile/consulta pos-fim.
- PF: bloqueio Cloud + UI apos `event.startTime`.

### 2026-07-20 — Hiring PF/massagista/roupeiro + UF DF

- Busca em Negociacao: `searchProfiles` agora resolve RoleProfile por `userId` (nao so pointer), hidrata `_User` sem nome, e o client sempre mescla cloud + fallback server.
- Brasilia: geocode/display corrigem `FE` → `DF` (`address-geocoding`, `normalizeBrazilUf`, form + `formatAddress`).

### 2026-07-21 — Sumula consulta / contratados / vagas / goleiros

- Sumula: msg distinta para view-only (nao-juiz) vs evento encerrado.
- Contratados (`invitedByContract`): card sem PIX/pagamento validado; titulo "Contratacao confirmada".
- Lista eventos pelada: "vaga(s) restante(s) para atletas".
- Admin: alerta + banner se < 2 goleiros confirmados nas ultimas 48h de inscricao.

### 2026-07-21 — PF Personal Trainer + UF DF na lista de peladas

- Perfil Preparador Fisico: campo money `athleteRate` — "Por quanto atua como Personal Trainer?"
- Exibicao FE→DF: `normalizeAddress` em pelada/event load + `formatPeladaLocation` (lista Peladas).

### 2026-07-21 — Aceite de convite infinito ("Aceitando convite...")

- Inbox: loading ficava ativo durante `alert.onDidDismiss()` e bloqueava o dialogo — afetava Gandula e todos os perfis.
- Corrigido: dismiss do loading antes do alerta de sucesso/erro; mesmo padrao em confirmacao de pagamento, hiring pessoal e reset de senha.

### 2026-07-20 — Busca "prep" nao achava Preparador

- Alias de papel (`prep`/`pf`/…) + inclusao de `_User.primaryRole` em `searchProfiles`.
- ACL de leitura publica em `RoleProfile` (beforeSave + backfill em `configureMuralClassPermissions`) — ACL so do dono impedia find client-side.
- Client: `role-search.util.ts`, race guard na searchbar, filtro da contratacao pessoal usa aliases.

### 2026-07-20 — Contagem eventos realizados + complemento local

- Feed peladas: `heldEventCount` em `listPeladasForFeed` — conta eventos com `teamSplit` salvo (`hasSavedTeamSplit`); UI em `peladas.page.html`.
- Lista eventos da pelada: exibe so o texto de `locationComplement` (sem label).
- Publicar `cloud/main.js` no Back4App para a contagem server-side (ha fallback client).

### 2026-07-20 — Correcoes aplicadas pos-auditoria

- Porteiro: scan/entries no painel quando `canManageGateTools`
- Roupeiro: contagem cega exige campos preenchidos
- Scout Cloud: exclusividade de atleta no `incrementScoutApontamento`
- Juiz: aceite marca convite antes da inscricao (+ recover)
- Torcedor: `goalScorers.clear()` ao reentrar predictions
- Hiring: modo presencial/remoto para cameraman e narrator
- Jornal/Radio: `loadDashboard` no enter; timeout de gravacao fecha UI
- CTAs informativos: Cobertura (cinegrafista) e Apoio em campo (gandula)
