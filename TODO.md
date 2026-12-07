# TODO — Fiecfy

## Back-end Laravel 11

- [x] API Laravel 11 em PHP 8+ com MySQL em `127.0.0.1:3306` e `.env.example` sem segredos.
- [x] Migrations para `users`, `artists`, `albums`, `songs`, `playlists` e `playlist_song`, com chaves estrangeiras e integridade referencial.
- [x] Relações 1:N e N:M com Eloquent e eager loading nas respostas necessárias.
- [x] CRUD REST, paginação com `paginate()` e busca por nome/título.
- [x] Soft Delete em playlists e endpoint de restauração.
- [x] Accessor/mutator para exibir duração em `MM:SS` e normalizar título de álbum.
- [x] Cadastro, login e logout com Laravel Sanctum e Bearer Token.
- [x] Criação, edição, exclusão e restauração de playlists protegidas com `auth:sanctum` e verificadas por proprietário.
- [x] FormRequests em entradas de artistas, álbuns, músicas, playlists e autenticação.
- [x] Upload com Storage, `storage:link` e asset WAV demo original no seed.
- [x] API Resources sem expor senha ou campos indevidos.
- [x] Mailable de boas-vindas com configuração Mailtrap no `.env.example`.
- [x] Exceções 401/404/422/500 em JSON padronizado no Laravel 11.
- [x] Factories/seeders compatíveis com `php artisan migrate:fresh --seed`.
- [x] CORS para `http://localhost:3000` e origem de produção por variável.

## Front-end React/Vite

- [x] Front-end React com JavaScript, sem TypeScript, usando Vite e Tailwind CSS.
- [x] Layout responsivo com Sidebar, header editorial, conteúdo e player persistente.
- [x] React Router com `/login` e `/`, usando navegação SPA.
- [x] Login controlado com `useState`, `value`, `onChange` e `preventDefault`.
- [x] Token Sanctum persistido em `localStorage`; Home protegida por `ProtectedRoute` e ações de playlist protegidas pela API.
- [x] `VITE_API_URL` usado para a URL da API.
- [x] Catálogo consumido com Axios em `useEffect`, `.map()` e `key` estável.
- [x] Busca, duração e paginação server-side exibida com controles Anterior/Próxima.
- [x] Proxy Laravel para busca Deezer com previews de 30 segundos.
- [x] Favoritos, playlists e capas locais persistidos no `localStorage`.
- [x] Cards preparados para as três faixas locais adicionadas via `storage:link`.
- [x] `AuthContext` e `PlayerContext` com `createContext`/`useContext`.
- [x] Player real com `<audio>` e `useRef()`.
- [x] Player com botões funcionais de faixa anterior/próxima e avanço automático no fim da música.
- [x] Playlists com ações Tocar tudo, tocar/pausar faixa e navegação pela ordem da playlist.
- [x] Catálogo em uma única grade com músicas locais da API Laravel e prévias Deezer, distinguindo a origem.
- [x] Skeletons `animate-pulse`, toasts, empty states e tratamento `try/catch/finally`.
- [x] CSS Modules em login e player para microinterações próprias.

## Entrega e verificação

- [x] `.gitignore` raiz sem `node_modules`, `.env`, arquivos de build e segredos.
- [x] Collection Postman com variável `base_url`, login que salva token e endpoints documentados.
- [x] README raiz com instalação, variáveis, seed, credenciais demo e arquitetura.
- [x] `docs/DEPLOY.md` com operação, storage, SMTP, CORS e smoke test.
- [x] `php artisan migrate:fresh --seed` e `php artisan test` executados com 7 testes e 29 asserções aprovadas.
- [x] `npm run build` executado com bundle Vite concluído.
- [x] Servidor Vite declarado no Webdev com `cwd: frontend` e porta 3000.
- [x] `GET /manus-routes.json`, `/` e `/login` verificados com HTTP 200.
- [x] Smoke test HTTP da API: health, login, catálogo paginado, playlists autenticadas, 401 sem token e áudio demo 200.

## Próximo passo opcional

- [ ] Configurar um provedor de hospedagem e domínio reais, preenchendo as variáveis de produção descritas em `docs/DEPLOY.md`.
