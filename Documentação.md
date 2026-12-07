# Plano de implementação — Fiecfy

## Objetivo

Construir o Fiecfy, um clone de streaming musical, com API RESTful em PHP 8+/Laravel 11/MySQL e front-end React/Vite/Tailwind em JavaScript, sem TypeScript.

## Escopo funcional

- Catálogo de artistas, álbuns e músicas.
- Playlists pertencentes ao usuário, com relação N:M com músicas.
- Cadastro/login/logout com Laravel Sanctum e Bearer Token.
- CRUD de entidades principais, paginação, busca e eager loading.
- Soft Delete para playlists.
- Mutator/accessor para duração da música.
- Upload de capas/faixas com Storage.
- API Resources e respostas JSON padronizadas.
- FormRequests, exceções centralizadas e e-mail de boas-vindas configurado para Mailtrap.
- Front-end com login, rota protegida, LocalStorage, catálogo, busca, playlist e player de áudio real.
- Context API para estado global do player.
- Skeleton loading, toasts, empty states, tratamento de erros e layout responsivo.
- README, `.env.example`, Collection HTTP e instruções de deploy.

## Arquitetura e estrutura

```text
fiecfy/
├── backend/                  # Laravel 11 API
│   ├── app/Http/Controllers/ # endpoints REST
│   ├── app/Http/Requests/    # validações de entrada
│   ├── app/Http/Resources/   # contratos JSON
│   ├── app/Mail/             # boas-vindas
│   ├── app/Models/           # User, Artist, Album, Song, Playlist
│   ├── database/             # migrations, factories e seeders
│   ├── routes/api.php        # API pública e protegida
│   └── .env.example          # MySQL em 127.0.0.1:3306
├── frontend/                 # React + Vite + Tailwind, JS
│   ├── src/components/       # Sidebar, Header, cards, player
│   ├── src/context/          # AuthContext e PlayerContext
│   ├── src/pages/            # Login e Home
│   ├── src/services/         # cliente HTTP
│   └── src/router/           # rota protegida
├── docs/fiecfy.postman.json  # Collection importável
├── Documentação.md
└── TODO.md
```

## Direção visual

### Estilos considerados

- **Editorial neon noturno (0,06):** interface escura de streaming com acentos verdes e tipografia editorial.
- **Dashboard glassmorphism (0,08):** painéis translúcidos, gradientes e navegação flutuante.
- **Terminal musical (0,07):** visual mais técnico, monocromático e baseado em dados.

### Estilo escolhido: Editorial neon noturno

**Movimento:** mistura de dark mode editorial com energia de club/nightlife, evitando parecer uma cópia literal do Spotify.

**Princípios:** contraste forte, leitura rápida, foco na capa e na faixa atual, estados vazios honestos, microinterações discretas.

**Paleta:** fundo `#07090A` e superfícies `#111516` criam profundidade; verde-lima `#B8F36B` é a assinatura de ação; lilás `#B89CFF` sinaliza descoberta; texto principal `#F3F5F1` e texto secundário `#8A9691` preservam legibilidade.

**Layout:** shell de aplicativo em duas regiões: navegação lateral fixa no desktop, conteúdo rolável em uma coluna editorial, e player persistente no rodapé. No mobile, a sidebar vira barra inferior compacta.

**Elementos de assinatura:** marca FIECFY em caixa alta com ponto verde; cards com capas grandes e metadados em microtipografia; player em painel escuro com linha de progresso verde-lima.

**Interação:** ações primárias respondem com leve elevação e mudança de cor; o estado da música atual é sempre visível; falhas aparecem em toasts sem esconder conteúdo.

**Animação:** skeleton shimmer/pulse durante rede; transições curtas de 160–220ms; capas em hover com overlay de play; nenhuma animação contínua que prejudique leitura.

**Tipografia:** `DM Sans` para interface e `Space Grotesk` para títulos/wordmark, com escala compacta e pesos 500–800.

**Essência:** Fiecfy é uma central de descoberta e escuta musical para estudantes e criadores que querem navegar por catálogos sem ruído. Personalidade: noturna, direta, curiosa.

**Voz:** títulos curtos e confiantes; CTAs com verbos de ação. Exemplos: “Escolha uma faixa e deixe o resto fluir.” / “Montar playlist”.

**Wordmark:** palavra FIECFY em tipografia geométrica, com o “Y” sugerindo uma bifurcação de descoberta e um ponto lime como marcador de reprodução.

**Cor proprietária:** verde-lima `#B8F36B`.

## Implementação

1. Instalar PHP 8.2, extensões Laravel e Composer; instalar/configurar MySQL em `3306`.
2. Criar Laravel 11 em `backend`, instalar Sanctum, criar migrations/models/controllers/requests/resources/mail/factories.
3. Implementar endpoints, seeders, upload, exceções, CORS e configuração de e-mail.
4. Criar React/Vite em `frontend`, instalar Router, Tailwind, Axios e Sonner.
5. Implementar autenticação, proteção de rotas, contexto do player, catálogo, playlist e player `<audio>`.
6. Configurar `manus-routes.json`, scripts, `.env.example`, README e Collection.
7. Rodar migrations/seeders, lint/build e smoke tests HTTP.
8. Declarar o servidor do front no Webdev em porta 3000 e verificar o preview.
