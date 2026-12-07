<?php

namespace Tests\Feature;

use App\Models\User;
use Tests\TestCase;

class ApiTest extends TestCase
{
    public function test_health_endpoint_reports_the_api_status(): void
    {
        $this->getJson('/api/health')
            ->assertOk()
            ->assertJsonPath('status', 'ok')
            ->assertJsonPath('service', 'fiecfy-api');
    }

    public function test_demo_user_can_login_and_read_their_profile(): void
    {
        $login = $this->postJson('/api/auth/login', [
            'email' => 'demo@fiecfy.app',
            'password' => 'password',
        ])->assertOk()->assertJsonStructure(['token', 'user']);

        $this->withToken($login->json('token'))
            ->getJson('/api/auth/me')
            ->assertOk()
            ->assertJsonPath('data.email', 'demo@fiecfy.app');
    }

    public function test_catalogue_returns_paginated_song_resources(): void
    {
        $this->getJson('/api/songs?per_page=3')
            ->assertOk()
            ->assertJsonStructure(['data', 'links', 'meta'])
            ->assertJsonCount(3, 'data')
            ->assertJsonStructure(['data' => [['id', 'title', 'duration_formatted', 'album']]]);
    }

    public function test_playlist_routes_require_sanctum_authentication(): void
    {
        $this->getJson('/api/playlists')->assertUnauthorized();
        $this->get('/api/playlists')->assertUnauthorized();
        $this->postJson('/api/playlists', ['name' => 'Sem token'])->assertUnauthorized();
    }

    public function test_seeded_demo_user_has_playlists(): void
    {
        $user = User::where('email', 'demo@fiecfy.app')->firstOrFail();
        $token = $user->createToken('feature-test')->plainTextToken;

        $this->withToken($token)
            ->getJson('/api/playlists')
            ->assertOk()
            ->assertJsonStructure(['data', 'meta', 'links'])
            ->assertJsonCount(3, 'data');

        $user->tokens()->delete();
    }
}
