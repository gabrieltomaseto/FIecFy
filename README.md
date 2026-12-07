# Fiecfy

Fiecfy é uma aplicação full-stack de descoberta musical, construída com **PHP 8.2+, Laravel 11, MySQL 8** e uma interface **React + Vite + Tailwind em JavaScript**, sem TypeScript.

A experiência foi desenhada como um editorial neon noturno: catálogo compacto, foco em capas e faixas, playlists do usuário e player persistente com áudio HTML5.

## Estrutura

```text
fiecfy/
├── backend/                 # API Laravel 11 + Sanctum
│   ├── app/Http/Controllers
│   ├── app/Http/Requests
│   ├── app/Http/Resources
│   ├── app/Models
│   ├── database/migrations
│   ├── database/seeders
│   └── routes/api.php
├── frontend/                # React/Vite/Tailwind em JavaScript
│   ├── src/components
│   ├── src/context
│   ├── src/pages
│   ├── src/router
│   └── src/services
├── docs/                    # deploy e Collection HTTP
├── Documentação.md
└── TODO.md
```

## Requisitos

- PHP 8.2+ com PDO MySQL, Composer 2+
- MySQL 8+ disponível em `127.0.0.1:3310` (ou outra porta configurada no `.env`)
- Node.js 22+ e npm

## Back-end

```bash
cd backend
test -f .env || cp .env.example .env
composer install
php artisan key:generate # somente na configuração inicial, se APP_KEY estiver vazia
php artisan optimize:clear
# migrate:fresh apaga e recria todas as tabelas; use apenas em banco de desenvolvimento descartável
php artisan migrate:fresh --seed
php artisan storage:link
php artisan serve --host=127.0.0.1 --port=8000
```

O `.env.example` usa banco `fiecfy`, usuário `root` e a porta local `3310`. O comando condicional preserva o `.env` existente ao receber uma nova versão. Configure sua senha e SMTP somente no `.env`, nunca no `.env.example` ou no Git. Não regenere uma `APP_KEY` já usada por uma instalação com dados que devam ser preservados.

Teste a API:

```bash
php artisan test
curl http://127.0.0.1:8000/api/health
```

### Credencial de demonstração

- E-mail: `demo@fiecfy.app`
- Senha: `password`

### API principal

- `POST /api/auth/register` e `POST /api/auth/login`
- `GET /api/auth/me` e `POST /api/auth/logout` com Bearer Token
- `GET /api/artists`, `GET /api/albums`, `GET /api/songs` com `search`, `per_page` e paginação
- CRUD protegido de artistas, álbuns e músicas
- `GET/POST/PUT/DELETE /api/playlists`
- `POST /api/playlists/{playlist}/songs` e `DELETE /api/playlists/{playlist}/songs/{song}`
- `POST /api/playlists/{playlist}/restore` para Soft Delete

As respostas usam Resources Laravel. Playlists são vinculadas ao proprietário autenticado, músicas carregam álbum/artista por eager loading e upload de capas/faixas usa o disco `public`.

## Front-end

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

O front usa `VITE_API_URL=http://127.0.0.1:8000/api` e abre em `http://127.0.0.1:3000`. O servidor declarado no Webdev usa `cwd: frontend`.

A interface implementa:

- login controlado com persistência do token Sanctum em `localStorage`;
- Home protegida em `/` e tela de login/cadastro em `/login`;
- busca server-side de músicas e álbuns;
- criação de playlists e adição de músicas;
- Context API para sessão e player;
- player real com `<audio>`, `useRef`, progresso, play/pause, faixa anterior/próxima e avanço automático;
- busca Deezer via proxy Laravel, com previews de 30 segundos retornados pela API;
- catálogo combinado de faixas locais e resultados Deezer, com fila no catálogo e reprodução em sequência nas playlists;
- favoritos e playlists com capa escolhida do computador, persistidos no `localStorage`;
- faixas locais servidas pelo disco público do Laravel;
- skeleton loading, estados vazios, toasts e layout responsivo.

## Verificação realizada

- `php artisan migrate:fresh --seed`
- `php artisan test` — 7 testes, 29 asserções
- `npm run build` — build Vite concluído
- HTTP `GET /`, `GET /login` e `GET /manus-routes.json` — 200
- HTTP health, login, paginação de músicas, playlists autenticadas e 401 sem token

Mais detalhes estão em [`docs/DEPLOY.md`](docs/DEPLOY.md) e a coleção importável está em [`docs/fiecfy.postman.json`](docs/fiecfy.postman.json).
