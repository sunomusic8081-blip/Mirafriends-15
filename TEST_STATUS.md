# Estado de verificação — MiraFriends SITE

## Correções e recursos implementados

- URLs do backend atualizadas para `https://server-1-ef73.onrender.com`; o guia do Render também usa o mesmo endereço.
- Avatares normalizados com URL absoluta do servidor e exibidos em feed, busca, amizades, stories, vídeos e perfis públicos.
- Tela de perfil público carrega o cabeçalho separadamente das publicações; falha ao obter posts não bloqueia a visualização da foto, do banner e dos dados do perfil.
- Mirax e Kwamis conversam pelo mecanismo local do servidor. O histórico é opcional e uma falha ao gravá-lo não bloqueia a resposta; os endpoints registram identificador técnico da solicitação sem registrar o texto privado. Mirax pode ler respostas em voz alta no chat próprio e nas mensagens do perfil oficial pela voz em português do navegador; Kwamis respondem somente por mensagens.
- O chat mantém histórico e apresenta links/trechos das Wikis quando a pergunta exige pesquisa online. Perguntas conversacionais simples não são enviadas à pesquisa. Os 19 PNGs dos Kwamis foram verificados e o cabeçalho do chat tem fallback de carregamento.
- MiraPersonalize foi adicionado em Configurações, com 15 áreas, oito estilos, prévia, aplicação, restauração, salvamento/sincronização de preferências, até cinco configurações e importação/exportação. A ordem dos widgets pode ser alterada por arrastar ou por setas no celular.
- A tela de créditos inclui animação, partículas, símbolos de cinco Miraculous disponíveis nos assets, participação visual do Mirax, música original sintetizada no navegador, pular/voltar e edição dos créditos no MiraADM.
- A gravação de lives usa MediaRecorder e composição local dos fluxos de vídeo/áudio recebidos no navegador, com download do arquivo no aparelho. Não grava no servidor.
- A conversa local de Mirax/Kwamis teve ajustes de contexto e reconhecimento de mensagens livres; testes verificam respostas que retomam o assunto escrito e aceitam correções. Continua sendo um sistema de regras/contexto/recuperação, não um modelo neural generativo.
- Permanecem as funcionalidades anteriores do frontend, incluindo identidade visual dos 19 Miraculous e área Ao vivo.

## Verificações executadas

- Análise sintática JSX de `site-app.jsx`, `site-personalize.jsx` e `site-lives.jsx` com TypeScript: aprovada, zero diagnósticos.
- Backend: `npm run check` aprovado; `npm test` com 50 testes aprovados, 0 falhas e 1 ignorado.
- Testes adicionais cobrem preparação idempotente do schema de IA em bancos existentes, tolerância a falhas do histórico, etiquetas, contas oficiais, presença dos 19 PNGs dos Kwamis, personalização, gravação, créditos e URL da API.

## Ainda não verificado em ambiente real

- O build Vite completo não foi concluído: `npm run build` informou `vite: not found`; a tentativa anterior de instalar dependências excedeu o tempo disponível porque o registro npm não pôde ser resolvido.
- Não houve teste visual no Android/iOS nem consulta ao Render/Neon de produção. O gravador depende de MediaRecorder, canvas.captureStream e codecs suportados pelo navegador; por isso a compatibilidade deve ser validada no aparelho/browser que fará a live. A confirmação final das fotos de outros usuários depende de publicar frontend e backend compatíveis e configurar `CORS_ORIGINS` com a origem exata do site.
- A voz do Mirax depende de `SpeechSynthesis` e de voz em português disponibilizada pelo navegador/app. Os Kwamis não usam saída de áudio.
