<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class DeezerController extends Controller
{
    public function search(Request $request)
    {
        $query = trim((string) $request->query('q', ''));

        if ($query === '') {
            return response()->json(['data' => [], 'total' => 0]);
        }

        $response = Http::timeout(10)->get('https://api.deezer.com/search', [
            'q' => $query,
            'limit' => min((int) $request->query('limit', 12), 25),
        ]);

        if ($response->failed()) {
            return response()->json(['message' => 'A busca Deezer está indisponível no momento.'], 502);
        }

        $payload = $response->json();

        return response()->json([
            'total' => (int) ($payload['total'] ?? 0),
            'data' => collect($payload['data'] ?? [])->map(fn (array $track) => [
                'id' => (string) ($track['id'] ?? ''),
                'source' => 'deezer',
                'title' => $track['title'] ?? 'Faixa sem título',
                'artist' => [
                    'id' => (string) ($track['artist']['id'] ?? ''),
                    'name' => $track['artist']['name'] ?? 'Artista desconhecido',
                    'picture_url' => $track['artist']['picture_medium'] ?? $track['artist']['picture'] ?? null,
                ],
                'album' => [
                    'id' => (string) ($track['album']['id'] ?? ''),
                    'title' => $track['album']['title'] ?? 'Álbum',
                    'cover_url' => $track['album']['cover_medium'] ?? $track['album']['cover'] ?? null,
                ],
                'duration_seconds' => (int) ($track['duration'] ?? 0),
                'preview_url' => $track['preview'] ?? null,
                'deezer_url' => $track['link'] ?? null,
            ])->values(),
        ]);
    }
}
