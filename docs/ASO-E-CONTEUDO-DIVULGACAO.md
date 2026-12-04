# ASO e conteúdo para divulgar o Controle de Bola

Textos prontos para colar nas lojas e nas redes. O app e o site já usam a frase de busca, a hashtag `#ControleDeBolaApp` e o link `https://controledebola.com/app`. As lojas não leem o repositório: o texto abaixo só passa a valer quando você cola no App Store Connect e no Play Console.

Não ofereça prêmio, destaque ou crédito em troca de avaliação. Apple e Google podem remover o app por isso. O app pede a nota pelo diálogo oficial do sistema, no máximo uma vez a cada 120 dias, depois de um compartilhamento concluído — e só no celular.

## Textos das lojas

Subtítulo da App Store (24 caracteres, limite 30):

```
Organize pelada e rachão
```

Palavras-chave da Apple (72 caracteres, limite 100). Sem repetir o nome do app. Sem espaço depois da vírgula:

```
pelada,rachão,racha,society,futebol amador,organizar jogo,craque,ranking
```

Descrição curta da Google Play (65 caracteres, limite 80):

```
Rede social do futebol amador. Organize pelada, rachão e society.
```

Descrição longa (App Store e Google Play):

```
Controle de Bola é a rede social do futebol amador. Organize pelada, rachão e society sem depender da bagunça do grupo de WhatsApp.

Confirme presença, monte o jogo e, no fim, celebre quem foi o craque e o goleador no mural. A galera compartilha o card e chama o próximo jogo.

O que você faz no app:
- Cria a pelada e os eventos (campo, futsal, society, beach)
- Confirma quem vai e controla a chegada, com portaria por QR quando quiser
- Acompanha caixa, cotinhas e mensalidades da pelada
- Vota no craque, no goleador e nos destaques
- Desafia outro time amador e guarda o placar
- Chama juiz, scout e a resenha da partida

Baixe, chame a galera da sua pelada e use #ControleDeBolaApp.
```

Screenshots: use tela real da lista de peladas e do mural (craque), não um mockup genérico.

## Sete posts (Instagram @controledebolaapp e TikTok, se você criar a conta)

Publique um por dia. No texto, use `#ControleDeBolaApp` `#pelada` `#futebolamador` `#rachão` e o link `https://controledebola.com/app`.

0. **Lançamento Android.** “Agora na Google Play e na App Store. A rede social do futebol amador chegou para a galera toda. Pesquisa Controle de Bola.”
1. **Organizar.** Foto da lista do app. “A próxima pelada cabe num app, não em cinquenta mensagens. Controle de Bola — organize pelada, rachão e society.”
2. **Confirmação.** Print de inscritos. “Quem vai de verdade aparece aqui. Chega de ‘to dentro’ que some na hora.”
3. **Craque.** Card do mural compartilhado pelo app. “Domingo teve craque. O card já sai pronto para o status.”
4. **Society.** Foto do campo + tela do evento. “Society também é pelada. Marca o horário, o valor e quem entra.”
5. **Caixa.** Tela de cotinha ou mensalidade, sem mostrar dados de ninguém. “A vaquinha do uniforme para de se perder no grupo.”
6. **Confronto.** Placar de dois times. “Seu time amador tem histórico. Desafia, joga e deixa o placar registrado.”
7. **Chamada.** Você falando para a câmera, 20 segundos. “Se a sua pelada ainda se organiza no WhatsApp, testa o Controle de Bola. Link na bio.”

Se abrir TikTok com o mesmo nome, passe a URL para colocarmos no Sobre do app. O Facebook hoje é um perfil numérico; uma Página com o nome do app é mais fácil de achar.

## Mensagem para grupo de WhatsApp ou Facebook

```
Pessoal, a próxima pelada dá para organizar sem a bagunça do grupo.

O Controle de Bola é a rede social do futebol amador: lista de quem vai, rachão, society, mural do craque e o card pronto para compartilhar.

https://controledebola.com/app

iPhone: App Store. Android: Google Play. Os dois já instalam.
```

Entre em grupos da sua cidade com esse texto. Uma vez, com contexto. Sem disparo em massa.

## O que só você faz

1. A Google Play já lista o app na busca “Controle de Bola” (30/11/2026). Publique o site `controledebolasite` para essa frase sair do ar e o Google deixar de mostrar a página antiga de teste interno.
2. Cole o subtítulo, as palavras-chave e a descrição longa no App Store Connect. Cole a descrição curta e a longa no Play Console. Troque os screenshots por tela real.
3. Poste o roteiro no Instagram, começando pelo lançamento “agora na Google Play e na App Store”. O link da Play já instala para quem não é testador.
4. Peça avaliação a quem já usa o app, no iPhone e no Android, sem brinde e sem “avalia que eu te destaco”.
5. Para organizador local (cerca de 3 mil a 30 mil seguidores): ofereça ajuda para montar a pelada dele no app e um card do craque para ele postar.
6. Não renomeie o app. Anúncio pago só depois que esses textos estiverem colados nas lojas.

## O que o código já faz

- Convite (“Convidar amigos” e “Chame a galera”) com a frase de pelada, rachão e society, hashtag e links.
- Card do mural com `#ControleDeBolaApp` e `https://controledebola.com/app?utm_source=mural&utm_medium=share` na imagem e no texto do compartilhamento.
- Pedido de avaliação nativo, sem recompensa, com intervalo de 120 dias (`StoreReviewPromptService`). O Android já inclui o plugin. O iOS recebe o mesmo plugin no próximo build do workflow, que roda o sync do Capacitor.
