<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class LocalAudioController extends Controller
{
    private const TRACKS = [
        'here-to-stay.mp3',
        'scourge-of-iron.mp3',
        'man-in-the-box.mp3',
    ];

    public function show(string $filename): BinaryFileResponse
    {
        abort_unless(in_array($filename, self::TRACKS, true), 404);

        $path = Storage::disk('public')->path('audio/'.$filename);
        abort_unless(is_file($path) && is_readable($path), 404);

        return response()->file($path, [
            'Content-Type' => 'audio/mpeg',
            'Accept-Ranges' => 'bytes',
            'Cache-Control' => 'public, max-age=86400',
        ]);
    }
}
