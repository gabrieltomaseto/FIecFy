<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Album extends Model
{
    use HasFactory;

    protected $fillable = ['artist_id', 'title', 'release_year', 'cover_path'];

    protected function title(): Attribute
    {
        return Attribute::make(
            get: fn (?string $value) => $value ? Str::title($value) : $value,
            set: fn (?string $value) => $value ? trim($value) : $value,
        );
    }

    protected $appends = ['cover_url'];

    public function getCoverUrlAttribute(): ?string
    {
        return $this->cover_path ? Storage::disk('public')->url($this->cover_path) : null;
    }

    public function artist()
    {
        return $this->belongsTo(Artist::class);
    }

    public function songs()
    {
        return $this->hasMany(Song::class)->orderBy('track_number');
    }
}
