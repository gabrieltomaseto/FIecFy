<?php

namespace Database\Seeders;

use App\Models\Album;
use App\Models\Artist;
use App\Models\Song;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

class LocalMusicSeeder extends Seeder
{
    public function run(): void
    {
        $tracks = [
            [
                'title' => 'Here to Stay',
                'artist' => 'Korn',
                'album' => 'Untouchables',
                'year' => 2002,
                'duration' => 276,
                'audio' => 'audio/here-to-stay.mp3',
                'cover' => 'covers/here-to-stay.jpg',
            ],
            [
                'title' => 'Scourge of Iron',
                'artist' => 'Cannibal Corpse',
                'album' => 'Torture',
                'year' => 2012,
                'duration' => 205,
                'audio' => 'audio/scourge-of-iron.mp3',
                'cover' => 'covers/scourge-of-iron.jpg',
            ],
            [
                'title' => 'Man in the Box',
                'artist' => 'Alice in Chains',
                'album' => 'Facelift',
                'year' => 1990,
                'duration' => 286,
                'audio' => 'audio/man-in-the-box.mp3',
                'cover' => 'covers/man-in-the-box.jpg',
            ],
        ];

        foreach ($tracks as $track) {
            if (! Storage::disk('public')->exists($track['audio'])) {
                $this->command?->warn("Áudio não encontrado, faixa ignorada: {$track['audio']}");
                continue;
            }

            $artist = Artist::firstOrCreate(['name' => $track['artist']], ['genre' => 'Metal/Rock']);
            $album = Album::firstOrCreate(
                ['artist_id' => $artist->id, 'title' => $track['album']],
                ['release_year' => $track['year'], 'cover_path' => Storage::disk('public')->exists($track['cover']) ? $track['cover'] : null],
            );

            if ($album->cover_path === null && Storage::disk('public')->exists($track['cover'])) {
                $album->update(['cover_path' => $track['cover']]);
            }

            Song::updateOrCreate(
                ['album_id' => $album->id, 'title' => $track['title']],
                ['duration_seconds' => $track['duration'], 'track_number' => 1, 'audio_path' => $track['audio'], 'is_explicit' => false],
            );

            $this->command?->info("Faixa disponível: {$track['artist']} - {$track['title']}");
        }
    }
}
