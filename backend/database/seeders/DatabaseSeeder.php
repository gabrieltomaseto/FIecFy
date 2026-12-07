<?php

namespace Database\Seeders;

use App\Models\Album;
use App\Models\Artist;
use App\Models\Playlist;
use App\Models\Song;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $demo = User::factory()->create([
            'name' => 'Fiecfy Demo',
            'email' => 'demo@fiecfy.app',
            'password' => 'password',
        ]);

        $artists = Artist::factory(8)->create();
        $songs = collect();

        $artists->each(function (Artist $artist) use (&$songs): void {
            Album::factory(2)->create(['artist_id' => $artist->id])->each(function (Album $album) use (&$songs): void {
                $songs = $songs->merge(Song::factory(5)->create(['album_id' => $album->id, 'audio_path' => null]));
            });
        });

        $playlist = Playlist::create([
            'user_id' => $demo->id,
            'name' => 'Primeiro giro',
            'description' => 'Uma seleção para testar o player do Fiecfy.',
        ]);
        $playlist->songs()->attach($songs->take(8)->pluck('id')->mapWithKeys(fn ($id, $index) => [$id => ['position' => $index + 1]])->all());

        Playlist::factory(2)->create(['user_id' => $demo->id])->each(function (Playlist $item) use ($songs): void {
            $item->songs()->attach($songs->random(5)->pluck('id')->all());
        });

        $this->call(LocalMusicSeeder::class);
    }
}
