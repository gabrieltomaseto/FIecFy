<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Validation\ValidationException;
use App\Http\Middleware\ForceJsonResponse;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->prepend(ForceJsonResponse::class);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(fn (Request $request, Throwable $e): bool => $request->is('api/*') || $request->expectsJson());

        $exceptions->render(function (NotFoundHttpException $exception, Request $request) {
            if (!$request->is('api/*') && !$request->expectsJson()) return null;
            return response()->json(['message' => 'Recurso ou rota não encontrado.', 'status' => 404], 404);
        });

        $exceptions->render(function (AuthenticationException $exception, Request $request) {
            if (!$request->is('api/*') && !$request->expectsJson()) return null;
            return response()->json(['message' => 'Autenticação necessária.', 'status' => 401], 401);
        });

        $exceptions->render(function (ValidationException $exception, Request $request) {
            if (!$request->is('api/*') && !$request->expectsJson()) return null;
            return response()->json(['message' => 'Os dados enviados são inválidos.', 'status' => 422, 'errors' => $exception->errors()], 422);
        });

        $exceptions->render(function (Throwable $exception, Request $request) {
            if (!$request->is('api/*') && !$request->expectsJson()) return null;
            return response()->json([
                'message' => app()->hasDebugModeEnabled() ? $exception->getMessage() : 'Erro interno do servidor.',
                'status' => 500,
            ], 500);
        });
    })->create();
