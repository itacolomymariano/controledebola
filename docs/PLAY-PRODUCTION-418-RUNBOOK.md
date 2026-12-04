# Play Produção — versão 418 (runbook humano)

Primeira promoção do AAB **418** (`2026.11.25.0418`) para **Produção** (nov/2026). Enquanto status = **Em análise**: **não** enviar novo AAB a Produção nem alterar código por causa das 3 ações recomendadas (são avisos, não bloqueio típico).

Contexto técnico: [AGENTS.md](../AGENTS.md) (Android 15+), [AUDITORIA-PLAY-I18N-2026-10-08.md](AUDITORIA-PLAY-I18N-2026-10-08.md), regressão edge-to-edge em [AGENT-ACTIVITY-CACHE.md](AGENT-ACTIVITY-CACHE.md) (2026-10-12).

---

## 1. Monitoramento (até sair de “Em análise”)

| Onde | O quê |
|------|--------|
| Play Console **web** → Produção | Status da versão 418: **Em análise** → **Disponível** / rollout ativo |
| App Play Console (móvel) | Pode atrasar; preferir web como fonte |
| E-mail + **Caixa de entrada** do Console | Rejeição, política, permissões, pedido de esclarecimento |

**Não fazer:** subir outro AAB para Produção com 418 pendente.

**Repo local:** `versionCode` pode estar **> 418** (`android/app/build.gradle`); correções futuras entram no **próximo** AAB, não no pacote em revisão.

### 3 ações recomendadas (só referência)

1. **Edge-to-edge** — app usa `StatusBar.setOverlaysWebView({ overlay: false })` + `--app-bottom-inset`; sem `EdgeToEdge` no `MainActivity` até `@capacitor/system-bars` estável no npm.
2. **APIs de barra descontinuadas** — majoritariamente `@capacitor/status-bar`, câmera Ionic, libs Material (bump de dependências no release seguinte).
3. **R8** — `minifyEnabled true` já ativo; pendente `shrinkResources` e AGP 9+ **após** go-live autorizado.

---

## 2. Smoke pós-aprovação (go-live)

Instalar pela **loja** (build de Produção, não só teste interno).

Checklist mínimo (~10 min), detalhes em [SMOKE-TEST-PRE-INSTALL.md](SMOKE-TEST-PRE-INSTALL.md):

| # | Validar |
|---|---------|
| 1 | Login → **Início**: hero + **6 portas** 2×3; aba Início no rodapé; user-bar sem faixa nativa estranha no topo |
| 2 | Rodapé/tabs sem corte (inset inferior); FAB e listas com margem correta |
| 3 | Abrir uma **pelada** ou **evento** (fluxo básico) |
| 4 | (Samsung / Android 15+ se possível) Mesmo critério da regressão documentada — comparar com captura alvo `p23-home-portas` em [MANUAL-SCREENSHOTS-PEDIDOS.md](MANUAL-SCREENSHOTS-PEDIDOS.md) |

**Opcional:** política de privacidade e Data safety ainda coerentes com o app ([AUDITORIA-PLAY-I18N-2026-10-08.md](AUDITORIA-PLAY-I18N-2026-10-08.md)).

---

## 3. Se houver rejeição

1. Copiar o **texto integral** do e-mail / painel Play (código ITMS-/motivo / política).
2. Abrir novo chat com o **Coordenador** e colar o texto — **não** antecipar patch sem diagnóstico.
3. Classificar: **política/conta** (humano no Console) vs **técnico** (AAB, permissões, targetSdk).
4. Só então: branch + AAB novo (ex. `versionCode` atual do repo) com escopo mínimo.

---

## 4. Débito Android (próximo AAB — só quando autorizar código)

Ordem sugerida **após** 418 no ar ou após rejeição técnica explícita:

1. `shrinkResources true` em `release` + `npm run build:android:aab` + smoke.
2. Bump `@capacitor/status-bar` / `@capacitor/camera` quando releases compatíveis com Android 15.
3. Edge-to-edge completo quando `@capacitor/system-bars` estiver no npm → `insetsHandling: 'css'` + smoke `p23-home-portas`.
4. AGP 9 em sprint separado (validar Capacitor 8).

Delegação: Gradle/AAB → **Coordenador**; CI quebrado → **ci-investigator**; Cloud → **não aplicável** a estes itens.