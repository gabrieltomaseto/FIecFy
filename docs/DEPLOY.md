# Deploy e operação do Fiecfy

## 1. Banco de dados

Crie um banco MySQL 8 e um usuário com acesso ao schema. Em produção, use a porta e as credenciais fornecidas pelo provedor. No desenvolvimento local deste projeto, o `.env.example` usa a porta `3310`.

```sql
CREATE DATABASE fiecfy CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fiecfy'@'%' IDENTIFIED BY 'uma-senha-forte';
GRANT ALL PRIVILEGES ON fiecfy.* TO 'fiecfy'@'%';
FLUSH PRIVILEGES;
```

## 2. Laravel API

1. Publique `backend/` em um runtime PHP 8.2+ com Composer.
2. Crie `.env` a partir de `.env.example` somente se ele ainda não existir; preserve o `.env` existente e configure `APP_KEY`, `APP_URL`, conexão MySQL, `FRONTEND_URL`, `SANCTUM_STATEFUL_DOMAINS` e SMTP.
3. Execute:

```bash
composer install --no-dev --optimize-autoloader
php artisan key:generate --force
php artisan migrate --force
php artisan storage:link
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

O servidor web deve apontar o document root para `backend/public`, nunca para a raiz do repositório. O endpoint de saúde é `GET /api/health` e não exige autenticação.

### Arquivos e uploads

O disco público do Laravel deve ter persistência. O comando `storage:link` expõe as capas e os áudios armazenados em `storage/app/public`. Em produção, prefira S3 ou volume persistente e ajuste `FILESYSTEM_DISK`.

### E-mail

O cadastro dispara `WelcomeUserMail`. Configure `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM_ADDRESS` e `MAIL_FROM_NAME`. Para validar sem SMTP real, use `MAIL_MAILER=log` ou `array` em um ambiente de teste.

## 3. Front-end

1. Em `frontend/.env`, defina a URL pública da API:

```env
VITE_API_URL=https://api.exemplo.com/api
```

2. Instale e gere os arquivos estáticos:

```bash
npm ci
npm run build
```

3. Sirva `frontend/dist` como SPA, com fallback de `/` para `index.html`. Mantenha `public/manus-routes.json` disponível.

O front não deve receber segredos: somente variáveis `VITE_*` públicas podem ser embutidas no bundle. O token de sessão é armazenado pelo navegador e enviado como `Authorization: Bearer`.

## 4. CORS e segurança

Atualize `FRONTEND_URL` e `config/cors.php` para os domínios reais. Use HTTPS, `APP_DEBUG=false`, senha forte de banco, rotação de tokens e limites de upload adequados. Não versione `.env`, tokens, dumps ou credenciais SMTP.

## 5. Smoke test pós-deploy

```bash
curl -fsS https://api.exemplo.com/api/health
curl -fsS https://app.exemplo.com/manus-routes.json
```

Depois, faça login pela interface, reproduza uma faixa com arquivo disponível, crie uma playlist e confirme a adição de uma música. Em caso de falha, verifique logs Laravel, permissões do storage, CORS e a URL compilada em `VITE_API_URL`.
