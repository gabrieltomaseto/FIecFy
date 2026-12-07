<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Song extends Model
{
    use HasFactory;

    protected $fillable = ['album_id', 'title', 'duration_seconds', 'track_number', 'audio_path', 'is_explicit'];

    protected $casts = [
        'duration_seconds' => 'integer',
        'track_number' => 'integer',
        'is_explicit' => 'boolean',
    ];

    protected $appends = ['duration_formatted', 'audio_url'];

    protected function durationFormatted(): Attribute
    {
        return Attribute::get(function (): string {
            $minutes = intdiv((int) $this->duration_seconds, 60);
            $seconds = (int) $this->duration_seconds % 60;
            return sprintf('%02d:%02d', $minutes, $seconds);
        });
    }

    protected function audioUrl(): Attribute
    {
        return Attribute::get(fn (): ?string => $this->audio_path
            ? Storage::disk('public')->url($this->audio_path)
            : null);
    }

    public function album()
    {
        return $this->belongsTo(Album::class);
    }

    public function playlists()
    {
        return $this->belongsToMany(Playlist::class)->withPivot('position')->withTimestamps();
    }
}
