# Faixas locais

A Home já exibe três cards preparados para arquivos adicionados manualmente:

- `Here to Stay` — Korn — `here-to-stay.mp3`
- `Courage of Iron` — Cannibal Corpse — `courage-of-iron.mp3`
- `Man in the Box` — Alice in Chains — `man-in-the-box.mp3`

Coloque os arquivos em:

```text
backend/storage/app/public/audio/
```

Depois execute na pasta `backend`:

```bash
php artisan storage:link
```

O front procura os arquivos em `VITE_AUDIO_BASE_URL`, que por padrão é `http://127.0.0.1:8000/storage`. As capas criadas pelo usuário não são enviadas ao servidor: são convertidas para Data URL e salvas no `localStorage` do navegador junto com favoritos e playlists.
