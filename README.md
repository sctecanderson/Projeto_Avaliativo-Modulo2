<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo-readme-escuro.png">
    <img src="docs/logo-readme.png" width="520" alt="Bruscando">
  </picture>
</h1>

**Perdeu? Bruscando, volta pra você.**

Achados e perdidos do bairro, em Brusque/SC. O nome é um trocadilho entre *Brusque* e *buscando*.

Todo bairro tem aquele grupo de WhatsApp cheio de mensagens como "alguém viu uma chave perdida na praça?". As mensagens se perdem no meio da conversa, ninguém sabe onde foi, não tem foto e quem perdeu nunca fica sabendo. O **Bruscando** organiza isso em um mural: cada objeto perdido ou achado vira um anúncio com foto, local e ponto no mapa, e quem se reconhece no anúncio chama a pessoa direto no WhatsApp, com a mensagem já escrita.

Projeto Final do Módulo 2 (Desenvolvimento Mobile com React Native), feito individualmente.

**Autor:** Anderson

## Links

- Vídeo de apresentação: _(adicionar o link do Google Drive ou do YouTube)_
- Download do APK: [versão online, com Supabase](https://expo.dev/accounts/sctec.anderson/projects/bruscando/builds/ad1f5ce3-b788-403e-92eb-9869c5cd4960) (extra, gerado da branch `feature/supabase`)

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
- **Publicar** (só logado) em cinco passos: Perdi/Achei, título e descrição (com contador), categoria em grade de cartões com ícone, local (com GPS opcional) e foto pela câmera ou galeria. O formulário é validado e, se faltar algo, um aviso perto do botão diz o que é e a tela rola até o campo.
- **Perfil** com avatar, números (publicados, abertos, resolvidos) e **Meus anúncios** em cartões grandes com a foto de fundo.
- **Só quem publicou** pode marcar o anúncio como resolvido ou apagá-lo.
- **Modo offline:** sem internet, o mural mostra a última lista salva no aparelho, com um aviso.
- **Apresentação de boas-vindas** na primeira vez que o app abre: slides em tela cheia com animação, botão "Pular" e "Começar". Dá para rever pelo Perfil, em "Rever apresentação".
- **Carrossel de fotos no topo do Mural**, acima da busca: 4 fotos de Brusque que passam sozinhas ou arrastadas (a última, "Ajude o bairro", abre a tela de publicar) e uma linha com os números reais do bairro (itens abertos e itens que já voltaram pra casa). A logo fica no topo e some ao rolar.
- **Foto do perfil**: toque no avatar para tirar uma foto, escolher da galeria ou remover. A foto fica no servidor (json-server), não na sessão.
- **Detalhes de experiência:** animação ao marcar como resolvido ("Voltou pra casa!") com vibração, vibração ao publicar, e um contador no Perfil de quantas pessoas você já ajudou a reencontrar o que perderam.

## Identidade visual

A paleta é calma e harmônica: um verde profundo como cor da marca (`#117A4D`, vindo da logo), verde-menta bem claro nos destaques suaves, neutros frios no fundo e um vermelho suave (`#D8434B`) só para itens perdidos. Todas as cores, sombras, espaços e raios ficam em `src/theme/tema.ts`.

A logo (`assets/logo-bruscando.png`) aparece só no topo do Mural; o ícone do app e a splash vêm do quadrado verde dela. Cabeçalhos das abas sobem junto com a rolagem, e o botão de voltar é redondo, no canto esquerdo. As ilustrações do login e do Mural vazio são desenhos próprios, gerados por `docs/ilustracoes/gerar_ilustracoes.py`.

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
| Recursos nativos | expo-camera, expo-image-picker, expo-location, react-native-maps, expo-linear-gradient, `Linking` e `Share` |
| Animação e vibração | Reanimated (toque com mola, entrada dos cartões, skeleton), `Animated` (apresentação, celebração) e expo-haptics |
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

São **60 testes** (unidade e componente) cobrindo a busca e o filtro do mural, o link do WhatsApp, as regras de validação do formulário, a montagem do novo anúncio, o login, a regra de dono do anúncio, as chamadas de PATCH e DELETE e as estatísticas do Perfil, o resumo do bairro, as iniciais e a foto do perfil e os componentes `Chip`, `BotaoAcao`, `CarrosselDestaques`, `ToqueAnimado`, `EsqueletoMural` e `MarcaBruscando`.

<img src="docs/prints/08-testes.png" width="432" alt="Resultado do npm test: 19 suítes e 60 testes passando">

## Como testar o modo offline

1. Abra o app com a API ligada e deixe o mural carregar.
2. Pare a API (Ctrl + C no terminal do `npm run api`).
3. Puxe o mural para baixo para atualizar. Os itens continuam na tela, com o aviso "Você está offline. Mostrando o mural salvo."

## Gerar o APK (opcional)

1. Crie uma conta gratuita em [expo.dev](https://expo.dev).
2. Confira se o IP do computador (`ipconfig`) é o mesmo do campo `env` do perfil `preview` em `eas.json` (hoje `192.168.2.56`) e troque se for outro. O arquivo `.npmrc` faz o EAS instalar as dependências com `legacy-peer-deps`, igual ao `npm install` local.
3. Rode:

   ```bash
   npm install -g eas-cli
   eas login
   eas build -p android --profile preview
   ```

4. Instale o APK no celular, ligue a API no computador (mesma rede Wi-Fi) e use o app.

O `app.json` já libera o tráfego HTTP (`usesCleartextTraffic`), necessário porque o json-server não usa HTTPS. No Expo Go o mapa funciona sem chave. No APK sem chave do Google Maps, a aba Mapa mostra uma lista dos itens com local. Para usar o mapa no APK, coloque a chave em `android.config.googleMaps.apiKey` no `app.json` e defina `EXPO_PUBLIC_MAPA_COM_CHAVE=sim` no `env` do `eas.json`.

## Estrutura do projeto

```
├── src/
│   ├── app/                  telas (Expo Router)
│   │   ├── _layout.tsx       providers, pilha e rotas protegidas
│   │   ├── (tabs)/           abas: Mural, Mapa e Perfil
│   │   ├── item/[id].tsx     detalhe (rota dinâmica)
│   │   ├── novo.tsx          publicar (só logado)
│   │   └── login.tsx         login
│   ├── components/           CartaoItem, CartaoGrande, BotaoAcao, Chip, CampoTexto, SecaoDoFormulario, Avatar, ToqueAnimado...
│   ├── contexts/             AuthContext e ItensContext
│   ├── hooks/                useLocalizacao, useIrParaPublicar
│   ├── schemas/              item.ts (Zod)
│   ├── services/             api, itens, auth, sessao, cache (SQLite), fotos e contato
│   ├── theme/                tema.ts (cores, sombras, espaços e raios)
│   ├── types/                Item e Usuario
│   └── utils/                funções puras (filtros, WhatsApp, mapa, permissões...)
├── assets/                   ícone, splash, logo e fotos da apresentação
├── docs/                     prints e script das ilustrações
├── __tests__/                testes (Jest + React Native Testing Library)
├── db.json                   dados da API (json-server)
└── eas.json                  configuração do build do APK
```

As telas não chamam o Axios diretamente: elas usam as funções de `services/`. A lógica que dá para testar fica em `utils/`, em funções puras.

## Organização do Git

- `main`: versão final.
- `develop`: integração das funcionalidades.
- Branches de feature, mantidas após o merge: `feature/base-e-navegacao`, `feature/mural`, `feature/detalhe-whatsapp`, `feature/mapa`, `feature/login`, `feature/publicar`, `feature/acoes-do-dono`, `feature/testes-e-docs`, `feature/identidade-visual`, `feature/experiencia-inicial`, `feature/visual-premium`, `feature/inspiracao-visual`, `feature/ilustracoes-e-acabamento`, `feature/mural-com-ilustracoes`, `feature/fotos-e-logo`, `feature/banner-com-fotos` e `feature/ui-v2`. Ajustes pequenos ficaram em branches `fix/`, `docs/` e `chore/`.

Os commits seguem o padrão `feat:`, `fix:`, `test:`, `docs:` e `chore:`, com mensagens em português.

## Melhorias futuras

- Fila offline: publicar sem internet e enviar quando a conexão voltar.
- Levar para a `main` o back-end de verdade que já está na branch `feature/supabase`.
- Filtro por categoria e ordenação por "mais perto de mim".
- Modo escuro.

## Extra: versão online (branch `feature/supabase`)

Fora dos requisitos do projeto. A `main` usa o json-server, como pede o enunciado. Na branch `feature/supabase` há uma versão experimental com login, banco e fotos no Supabase, que funciona sem o computador ligado. O APK do link acima foi gerado dessa branch.
