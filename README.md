# Bruscando

**Perdeu? Bruscando, volta pra você.**

Achados e perdidos do bairro, em Brusque/SC. O nome é um trocadilho entre *Brusque* e *buscando*.

Todo bairro tem aquele grupo de WhatsApp cheio de mensagens como "alguém viu uma chave perdida na praça?". As mensagens se perdem no meio da conversa, ninguém sabe onde foi, não tem foto e quem perdeu nunca fica sabendo. O **Bruscando** organiza isso em um mural: cada objeto perdido ou achado vira um anúncio com foto, local e ponto no mapa, e quem se reconhece no anúncio chama a pessoa direto no WhatsApp, com a mensagem já escrita.

Projeto Final do Módulo 2 (Desenvolvimento Mobile com React Native), feito individualmente.

**Autor:** Anderson

## Links

- Vídeo de apresentação: _(adicionar o link do Google Drive ou do YouTube)_
- Download do APK: _(adicionar o link gerado pelo EAS, se foi gerado)_

## Prints

| Mural | Detalhe | Mapa | Perfil |
|---|---|---|---|
| <img src="docs/prints/01-mural.jpg" width="190"> | <img src="docs/prints/02-detalhe.jpg" width="190"> | <img src="docs/prints/03-mapa.jpg" width="190"> | <img src="docs/prints/04-perfil.jpg" width="190"> |

**Publicar** (cinco passos, com aviso do que falta preencher):

| Passos 1 e 2 | Passos 3 e 4 | Passo 5 (foto) |
|---|---|---|
| <img src="docs/prints/05-publicar-passos-1-e-2.jpg" width="190"> | <img src="docs/prints/06-publicar-categoria-e-local.jpg" width="190"> | <img src="docs/prints/07-publicar-foto.jpg" width="190"> |

## O que o app faz

- **Mural** com a lista de itens da API, busca por título, descrição ou local (sem diferenciar acentos) e filtro Todos / Perdidos / Achados. Itens resolvidos ficam apagados no fim da lista.
- **Detalhe** com foto (ou ícone da categoria), selos, descrição, local, data, quem publicou e um mapa pequeno com o ponto.
- **WhatsApp:** o botão **"É meu!"** (item achado) ou **"Eu achei!"** (item perdido) abre a conversa com a mensagem pronta. Também dá para **compartilhar** o anúncio.
- **Mapa do bairro** com um alfinete por item aberto que tenha coordenada (verde = achado, vermelho = perdido). Tocar no balão abre o detalhe.
- **Login** com sessão guardada no aparelho: ao reabrir o app a pessoa continua logada.
- **Publicar** (só logado) com formulário validado, foto tirada pela câmera e localização do GPS, ambos opcionais.
- **Meus anúncios** na aba Perfil.
- **Só quem publicou** pode marcar o anúncio como resolvido ou apagá-lo.
- **Modo offline:** sem internet, o mural mostra a última lista salva no aparelho, com um aviso.
- **Apresentação de boas-vindas** na primeira vez que o app abre: slides em tela cheia com animação, botão "Pular" e "Começar". Dá para rever pelo Perfil, em "Rever apresentação".
- **Banners no topo do Mural**, que passam sozinhos e podem ser arrastados: movimento do bairro (itens abertos), quantos itens já voltaram pra casa, uma dica de segurança e um convite para publicar. Os números vêm dos dados reais da API.
- **Detalhes de experiência:** animação ao marcar como resolvido ("Voltou pra casa!") com vibração, vibração ao publicar, e um contador no Perfil de quantas pessoas você já ajudou a reencontrar o que perderam.

## Identidade visual

A paleta é calma e harmônica: um verde profundo como cor da marca (`#117A4D`, vindo da logo), verde-menta bem claro nos destaques suaves, neutros frios no fundo e um vermelho suave (`#D8434B`) só para itens perdidos. Todas as cores ficam em `src/theme/tema.ts`. O ícone e o splash vêm da logo oficial.

## Tecnologias

| Área | Tecnologia |
|---|---|
| Base | Expo SDK 58, React Native 0.88, React 19, TypeScript 6 |
| Navegação | Expo Router (abas, pilha, rota dinâmica, modais e `Stack.Protected`) |
| Formulários | React Hook Form + Zod |
| API | Axios + json-server |
| Estado global | Context API (`AuthContext` e `ItensContext`) |
| Sessão | expo-secure-store |
| Offline | expo-sqlite |
| Recursos nativos | expo-camera, expo-location, react-native-maps, `Linking` e `Share` |
| Animação e vibração | `Animated` (cartões do mural, celebração) e expo-haptics |
| Testes | Jest + React Native Testing Library (jest-expo) |
| Build | EAS Build (APK) |

## Como executar

Pré-requisitos: Node.js 22.13 ou superior, Git, o app **Expo Go** no celular Android e o computador e o celular **na mesma rede Wi-Fi**.

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/sctecanderson/Projeto_Avaliativo-Modulo2
   cd Projeto_Avaliativo-Modulo2
   npm install --legacy-peer-deps
   ```

2. Crie o arquivo `.env` a partir do exemplo e coloque o **IP do seu computador** (no Windows, veja o "Endereço IPv4" com `ipconfig`):

   ```bash
   cp .env_example .env
   ```

   ```
   EXPO_PUBLIC_API_URL=http://192.168.0.15:3000
   ```

3. Em um terminal, suba a API (json-server). Deixe-o aberto:

   ```bash
   npm run api
   ```

   Confira no navegador do celular se `http://SEU_IP:3000/itens` abre.

4. Em outro terminal, inicie o app e leia o QR Code com o Expo Go:

   ```bash
   npx expo start -c
   ```

### Login de teste

| Usuário | E-mail | Senha |
|---|---|---|
| Ana | `ana@bruscando.app` | `123456` |
| Bruno | `bruno@bruscando.app` | `123456` |
| Carla | `carla@bruscando.app` | `123456` |

### Problemas comuns no Windows

- **"a execução de scripts foi desabilitada" ao rodar `npm` ou `npx`:** rode uma vez `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.
- **O mural mostra "Não foi possível carregar o mural":** o celular não alcançou a API. Confira o IP no `.env`, reinicie o Expo com `npx expo start -c` e libere a porta 3000 no Firewall do Windows.

## Testes

```bash
npm test
```

São **58 testes** (unidade e componente) cobrindo a busca e o filtro do mural, o link do WhatsApp, as regras de validação do formulário, a montagem do novo anúncio, o login, a regra de dono do anúncio, as chamadas de PATCH e DELETE e as estatísticas do Perfil, os textos dos banners do Mural e os componentes `Chip`, `BotaoAcao`, `CarrosselDestaques`, `ToqueAnimado` e `EsqueletoMural`.

_(Adicionar aqui um print do resultado do `npm test` no terminal.)_

## Como testar o modo offline

1. Abra o app com a API ligada e deixe o mural carregar.
2. Pare a API (Ctrl + C no terminal do `npm run api`).
3. Puxe o mural para baixo para atualizar. Os itens continuam na tela, com o aviso "Você está offline. Mostrando o mural salvo."

## Gerar o APK (opcional)

1. Crie uma conta gratuita em [expo.dev](https://expo.dev).
2. Troque `SEU_IP` pelo IP do computador no campo `env` do perfil `preview` em `eas.json`.
3. Rode:

   ```bash
   npm install -g eas-cli
   eas login
   eas build -p android --profile preview
   ```

4. Instale o APK no celular, ligue a API no computador (mesma rede Wi-Fi) e use o app.

O `app.json` já libera o tráfego HTTP (`usesCleartextTraffic`), necessário porque o json-server não usa HTTPS. No APK o mapa exige uma chave do Google Maps; no Expo Go ele funciona sem chave.

## Estrutura do projeto

```
├── src/
│   ├── app/                  telas (Expo Router)
│   │   ├── _layout.tsx       providers, pilha e rotas protegidas
│   │   ├── (tabs)/           abas: Mural, Mapa e Perfil
│   │   ├── item/[id].tsx     detalhe (rota dinâmica)
│   │   ├── novo.tsx          publicar (só logado)
│   │   └── login.tsx         login
│   ├── components/           Chip, CartaoItem, Selo, BotaoAcao, CampoTexto, CameraFoto, Celebracao...
│   ├── contexts/             AuthContext e ItensContext
│   ├── hooks/                useLocalizacao, useIrParaPublicar
│   ├── schemas/              item.ts (Zod)
│   ├── services/             api, itens, auth, sessao e cache (SQLite)
│   ├── theme/                tema.ts (cores, espaços e raios)
│   ├── types/                Item e Usuario
│   └── utils/                funções puras (filtros, WhatsApp, mapa, permissões...)
├── __tests__/                testes (Jest + React Native Testing Library)
├── db.json                   dados da API (json-server)
└── eas.json                  configuração do build do APK
```

As telas não chamam o Axios diretamente: elas usam as funções de `services/`. A lógica que dá para testar fica em `utils/`, em funções puras.

## Organização do Git

- `main`: versão final.
- `develop`: integração das funcionalidades.
- Branches de feature, mantidas após o merge: `feature/base-e-navegacao`, `feature/mural`, `feature/detalhe-whatsapp`, `feature/mapa`, `feature/login`, `feature/publicar`, `feature/acoes-do-dono`, `feature/testes-e-docs`, `feature/identidade-visual`, `feature/experiencia-inicial`, `feature/visual-premium`, `feature/inspiracao-visual`, `feature/ilustracoes-e-acabamento`, `feature/mural-com-ilustracoes`, `feature/fotos-e-logo`, `feature/banner-com-fotos` e `feature/ui-v2`.

Os commits seguem o padrão `feat:`, `fix:`, `test:`, `docs:` e `chore:`, com mensagens em português.

## Melhorias futuras

- Fila offline: publicar sem internet e enviar quando a conexão voltar.
- Trocar o json-server por um back-end de verdade (Supabase ou Firebase) com upload da foto.
- Filtro por categoria e ordenação por "mais perto de mim".
- Modo escuro.

## Acabamento visual (feature/visual-premium)

- **Toque com mola**: botões, chips, cartões e o botão "Publicar" encolhem levemente ao toque (Reanimated) e dão uma vibração curta. Quem usa "reduzir movimento" no Android não vê a mola.
- **Cartões com sombra suave** e entrada animada em cascata, em vez de bordas duras.
- **Skeleton de carregamento**: o mural mostra cartões "fantasma" pulsando enquanto carrega.
- **Banners em degradê** (`expo-linear-gradient`) com ícone em marca d'água.
- **Saudação personalizada** no topo do Mural e barra de abas elevada.

## Inspiração visual (feature/inspiracao-visual)

- **Ícone e splash novos**, feitos a partir da logo do Bruscando (`docs/logo-bruscando.png`).
- **Foto redonda** nos cartões do Mural (o WhatsApp só aparece depois de abrir o anúncio).
- **Perfil reformulado**: avatar com iniciais, números (publicados, abertos, resolvidos), "Meus anúncios" em cartões grandes com a foto de fundo, menu de atalhos em linhas com ícone e botão fixo "Publicar outro".

## Ilustrações com pessoas (feature/ilustracoes-e-acabamento)

- Os 4 slides da apresentação, a tela de login e o mural vazio usam **ilustrações de pessoas** em estilo vetor, nas cores do app. São desenhos próprios (sem banco de imagens, sem direitos autorais de terceiros), gerados pelo script `docs/ilustracoes/gerar_ilustracoes.py` e exportados em `assets/ilustracoes/`.
- A tela de login ganhou `KeyboardAvoidingView`, para o teclado não cobrir os campos.

## Mural com ilustrações (feature/mural-com-ilustracoes)

- Os banners do topo do Mural (movimento do bairro, "voltou pra casa", dica de segurança e publicar) agora têm **ilustrações de pessoas**: duas vizinhas olhando o mapa, uma pessoa abraçando o cachorro, a troca de um objeto em local seguro e alguém fotografando um item. Scripts em `docs/ilustracoes/`.
- O carrossel ficou **acima da busca**, junto com os filtros, e rola com a lista. A saudação virou uma linha pequena e discreta.

## Fotos e logo (feature/fotos-e-logo)

- O ícone do app e a splash vêm do quadrado verde da logo oficial.
- Os **4 slides da apresentação** agora usam imagens com pessoas de Brusque (`assets/ilustracoes/foto-slide-*.jpg`), uma para cada passo: perdeu algo, veja no mapa, fale direto e ajude o bairro.

## Banner com fotos e logo no Mural (feature/banner-com-fotos)

- O **carrossel do topo do Mural** passou a usar as mesmas 4 fotos de Brusque da apresentação, passando sozinhas ou arrastadas. A última ("Ajude o bairro") abre a tela de publicar. Embaixo fica uma linha pequena com os números do bairro (itens abertos e itens que já voltaram pra casa).
- A **logo oficial** (`assets/logo-bruscando.png`, fundo transparente) aparece só no cabeçalho do **Mural**, à esquerda. As outras telas usam título simples.
- Novo ícone do app e da splash, a partir do ícone 3D oficial (`docs/logo-bruscando.png` guarda a logo completa).

## UI v2 (feature/ui-v2)

- **Paleta nova e mais calma**: o amarelo forte saiu; a marca é um verde profundo, os destaques são verde-menta e o vermelho aparece só para o que foi perdido.
- **Cabeçalhos que sobem com a rolagem**: no Mural, a logo (PNG sem fundo) fica no topo da lista e some ao deslizar. Mapa e Perfil também têm o título dentro da tela, sem tarja fixa. As telas de Detalhe, Publicar e Login usam um cabeçalho leve, sem tarja de cor.
- **Botão de voltar** redondo no canto esquerdo (Mapa, Perfil, Detalhe, Publicar e Login).
- **Foto do perfil**: toque no avatar para tirar uma foto, escolher da galeria ou remover. A foto fica no servidor (json-server), não na sessão.
- **Publicar redesenhado**: cinco passos em cartões numerados, escolha Perdi/Achei com ícones, categorias em grade de cartões com ícone, campos com ícone, contador de caracteres, foto por câmera ou galeria e botão fixo "Publicar no mural".
