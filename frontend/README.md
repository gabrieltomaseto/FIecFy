# Fiecfy Front-end

Interface React/Vite em JavaScript (sem TypeScript) para a API Laravel do Fiecfy.

## Executar

```bash
cp .env.example .env
npm install
npm run dev
```

O front usa `VITE_API_URL` (por padrão `http://127.0.0.1:8000/api`) e `VITE_AUDIO_BASE_URL` para os arquivos locais. A Home exige login e token Sanctum. O login demo é `demo@fiecfy.app` / `password`, conforme o seed do back-end.

## Organização

- `src/context`: sessão e player global.
- `src/services`: cliente Axios com Bearer Token.
- `src/components`: shell, cards, linhas de música e player persistente.
- `src/pages`: login e catálogo protegido.
- `src/router`: proteção da rota principal.

O player utiliza um elemento HTML `<audio>` e `useRef`; os botões anterior/próxima controlam a fila atual, inclusive as faixas de uma playlist, e a reprodução avança automaticamente ao terminar uma faixa. O catálogo reúne as músicas locais retornadas por `/api/songs` e as prévias de 30 segundos de `/api/deezer/search`; cada origem é identificada no card. Capas ausentes recebem um tratamento visual de fallback. Favoritos e playlists com capa escolhida no computador são armazenados no `localStorage`.
