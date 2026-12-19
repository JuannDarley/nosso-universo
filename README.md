# Nosso Infinito

Aplicação estática em português, com capítulos independentes. A barra inferior dá acesso direto às seções. Em telas menores, toque em Mais para abrir o menu completo. Depois da primeira entrada, o menu também aparece na introdução. O símbolo de infinito volta ao começo. O ícone de som ativa uma harmonia sintetizada localmente. A música do casal tem controle próprio.

## Instalação e execução

Use Node.js 24 e npm. Na pasta do projeto, execute

```sh
npm ci
npm run dev
```

Abra o endereço indicado pelo Vite. Para validar e servir o pacote otimizado, execute

```sh
npm run lint
npm test
npm run build
npx vite preview --host 127.0.0.1
```

O build executa TypeScript antes de gerar dist/. Use HTTP para abrir a aplicação. As dependências são necessárias durante o desenvolvimento e a compilação. O site publicado não precisa consultar serviços externos.

Com o preview na porta 4173 e sem a música real, rode `npm run test:browser` em outro terminal. O teste usa Chromium em /usr/bin/chromium (ou variável CHROME) e FFmpeg no PATH. Ele percorre os capítulos e simula um MP3 em memória. Os testes de calendário em tests/time.mjs incluem meia-noite, ano bissexto e ativação do encontro.

## Estrutura e personalização

- src/main.tsx reúne navegação, diálogo, relógio, capítulos e som ambiente.
- src/scenes/Space.tsx contém o globo e a constelação. Vinyl.tsx gera o disco. As cenas WebGL são carregadas sob demanda e desmontadas ao sair do capítulo.
- src/Player.tsx controla mídia e análise de frequências. src/style.css contém os envelopes em CSS 3D, animações e layout.
- src/time.ts calcula intervalos e dia local com Luxon.
- src/data/story.ts concentra os dados editáveis. Após qualquer mudança, gere novamente dist/.

Em config, start é uma data ISO local. A configuração inicial usa 20/11/2025 à meia-noite em America/Sao_Paulo. Em places, ajuste name, lat e lon em graus decimais. Lisboa é provisória. Mantenha os dois pontos na ordem Brasil e Portugal.

Edite titles e quotes mantendo a ordem dos capítulos. signature e secret guardam a assinatura e a carta escondida. Na declaração final, use `\n\n` entre parágrafos. Em letters, cada par contém tema e declaração. Em emotions, cada linha começa pela condição e segue com uma ou mais respostas em rodízio. Para incluir voz em uma resposta, acrescente ao final do arquivo, por exemplo,

```ts
emotions[0].messages[0].audio = "./audio/saudade.mp3"
```

Coloque o arquivo correspondente em public/audio/. 

### Como trocar a mensagem de Hoje

Abra Hoje no site e copie a frase exibida. Em `src/data/story.ts`, procure essa frase na lista `daily` e substitua apenas o texto entre aspas. Salve e, se o site estiver publicado, gere e publique o novo build. A troca automática continua à meia-noite de São Paulo. A frase editada voltará no próximo ciclo, atualmente a cada dez dias.

Em daily, adicione frases à lista, mantendo pelo menos uma. A escolha usa o dia de calendário no fuso configurado e se repete ao fim da lista. Alterar o tamanho da lista pode mudar a frase do dia.

### Memórias

Nas dez memórias atuais, o campo `title` contém a data exatamente como aparece no botão e no topo do diálogo. Adicione um objeto a memories. A posição da estrela é automática. Somente title e text são necessários. Use títulos distintos. Para incluir mídia, copie os arquivos para public/images/ e public/audio/ e use caminhos relativos como neste modelo.

```ts
{ title: "Título", text: "Texto", date: "Data real", image: "./images/foto.webp", audio: "./audio/voz.mp3" }
```

### Música

Copie o MP3 autorizado para public/audio/nossa-musica.mp3. O nome é sensível a maiúsculas. Para outro caminho, altere config.music. Sem arquivo reproduzível, o player mostra um aviso. A reprodução depende de um toque.

### Primeiro encontro

Mantenha meetingCountdownEnabled em false e meetingDate em null até a confirmação. Depois, preencha meetingDate com a data e hora reais no formato ISO `AAAA-MM-DDTHH:mm:ss` no fuso configurado ou com deslocamento explícito. Defina meetingCountdownEnabled como true. O contador desaparece quando o instante chega.

## Publicação

O Vite usa base relativa, inclusive em subpastas. Publique somente o conteúdo gerado em dist/.

### GitHub Pages

1. Crie um repositório no GitHub. Para manter o código fora do repositório público, use um repositório exclusivo para os arquivos compilados.
2. Execute npm run build. Envie o conteúdo de dist/ para a raiz da branch main desse repositório, com index.html na raiz e as subpastas preservadas.
3. Em Settings → Pages, selecione Deploy from a branch, main e /(root). Salve e confira a URL fornecida pelo GitHub.
4. A cada atualização, substitua os arquivos publicados pelo novo build.

### Render

1. Envie o projeto com package-lock.json para um repositório e conecte-o ao Render.
2. Escolha New → Static Site, selecione a branch e a raiz que contém package.json.
3. Configure NODE_VERSION como 24, Build Command como `npm ci && npm run build` e Publish Directory como `dist`. Crie o site e teste o endereço gerado.

## Privacidade

A meta robots pede noindex, nofollow e noarchive. Isso não torna o site privado. Qualquer pessoa com acesso ao endereço público pode baixar textos, fotos e áudios, inclusive a carta escondida e arquivos sem links. Para restringir o acesso, use hospedagem com autenticação. Revise os arquivos e autorizações antes de publicar. A aplicação não solicita localização, câmera ou microfone e não usa analytics. O navegador guarda localmente a visita inicial e os índices das próximas respostas. O provedor de hospedagem pode manter registros de acesso.

## Recursos

- Paisagem original gerada para este projeto com OpenAI ImageGen e comprimida em WebP. Envelopes, estrelas animadas, disco, som ambiente e efeitos são gerados pelo código.
- [Textura terrestre dos exemplos do Three.js](https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg), baseada no [Blue Marble da NASA](https://visibleearth.nasa.gov/collection/1484/blue-marble). Crédito de imagem à NASA. Sem vínculo ou endosso.
- Cormorant Garamond e Manrope via Fontsource (SIL OFL), Lucide (ISC e MIT), React, Three.js, [React Three Fiber](https://github.com/pmndrs/react-three-fiber), Drei e Luxon (MIT). Avisos locais em public/licenses/.
- [GSAP](https://gsap.com/community/standard-license/) sob a licença padrão gratuita para este uso. Dependências e versões em package-lock.json.
