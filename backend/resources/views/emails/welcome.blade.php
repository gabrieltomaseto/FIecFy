<!doctype html>
<html lang="pt-BR">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bem-vindo ao Fiecfy</title>
</head>
<body style="margin:0;background:#090909;color:#f5f5f5;font-family:Arial,sans-serif;line-height:1.6">
    <div style="max-width:600px;margin:32px auto;padding:32px;background:#171717;border:1px solid #303030;border-radius:16px">
        <p style="margin:0 0 24px;color:#1ed760;font-size:13px;font-weight:bold;letter-spacing:2px">FIECFY</p>
        <h1 style="margin:0 0 16px;font-size:28px">Bem-vindo ao Fiecfy, {{ $user->name }}!</h1>
        <p>Sua conta foi criada com sucesso. Explore artistas, álbuns, músicas e monte suas próprias playlists.</p>
        <p style="margin:28px 0">
            <a href="{{ env('FRONTEND_URL', 'http://localhost:3000') }}" style="display:inline-block;padding:12px 20px;border-radius:999px;background:#1ed760;color:#000;text-decoration:none;font-weight:bold">Abrir o Fiecfy</a>
        </p>
        <p style="margin:0;color:#a0a0a0">Até mais,<br>Equipe Fiecfy</p>
    </div>
</body>
</html>
