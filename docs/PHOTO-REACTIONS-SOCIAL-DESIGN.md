# Reações em fotos — desenho social (fase C)

## Objetivo

Reforçar emoção sem virar feed algorítmico. A mesma galeria `app-photo-gallery` vale para evento, atleta, time em atividade, atleta lenda e time lenda.

## Status (2026-12-03)

- Reações Curtir, Gol, Garra e Risada em todas as galerias `PhotoPost`. No evento, só quem está confirmado. Nas outras, qualquer usuário logado.
- Compartilhar abre a folha do aparelho com autor, legenda e URL da imagem. Sem push.
- Comentário até 280 caracteres (`PhotoComment`), mesma permissão da reação, filtro de texto, autor pode apagar o próprio. Sem notificação.
- Denunciar explica o efeito e pede confirmação. A foto deixa de voltar na lista de quem denunciou.
- Rodapé: quem postou e data e hora.
- Fotos fixas (escudo, sede, avatar, documento, ingresso) não entram.

## Deploy

`npm run build:cloud`, publicar `cloud/main.js` e rodar de novo `configurePhotoPostClassPermissions` (inclui `PhotoComment`).

## Fora desta etapa

Push ao autor, ranking de fotos e reações em avatar, documento ou ingresso.