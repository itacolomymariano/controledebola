# Moderação de conteúdo — fase 1 (regras)

## Texto

- **Cloud:** `assertTextDiscipline` em [`21-content-discipline.js`](../cloud/source/21-content-discipline.js), aplicado em legendas de foto (`20-photo-posts.js`), contato (`02b-contact-messages.js`) e, onde já existia, comentários de mídia (`01b` + `12-event-media.js`).
- **Cliente:** [`comment-discipline.util.ts`](../src/app/core/utils/comment-discipline.util.ts) — validação prévia; chave i18n `discipline.blocked`.

## Imagens

- Novas contas (&lt; 7 dias): `PhotoPost.moderationStatus = pending` até revisão manual no Back4App.
- Demais contas: `approved` na publicação.
- **Denúncia:** botão na galeria pede confirmação → `reportPhotoPost` grava `ContentReport` aberto. A foto some só para quem denunciou.
- **Moderadores:** campo `_User.platformModerator`, gravado só com Master Key no Back4App. Não é papel do cadastro. Eles recebem push e mensagem na caixa (sem a imagem) e abrem `/moderation`.
- Na fila: apagar a foto (`removeReportedPhoto`), manter (`dismissContentReport`) ou restringir quem publicou (`restrictReportedAuthor`, liga `restricted` e bloqueia foto e comentário novos).
- Se a imagem envolver criança ou adolescente em contexto sexual, o moderador apaga, restringe e aciona o Disque 100. O app não reenvia a imagem.
- Pós-deploy: publicar `cloud/main.js` e marcar `platformModerator` nos usuários escolhidos.

## Fase 2 (fora do escopo atual)

- API de visão (NSFW/CSAM), PhotoDNA, fila automática.

## App Store / Play

- Manter link de contato em Sobre e política de denúncia visível nas galerias.