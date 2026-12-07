<?php
namespace App\Http\Controllers;
use App\Http\Requests\StoreSongRequest;
use App\Http\Requests\UpdateSongRequest;
use App\Http\Resources\SongResource;
use App\Models\Song;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
class SongController extends Controller
{
    public function index(Request $request)
    {
        $songs = Song::query()
            ->with('album.artist')
            ->whereNotNull('audio_path')
            ->when($request->string('search')->trim()->value(), fn ($query, $search) => $query->where('title', 'like', "%{$search}%"))
            ->orderBy('title')
            ->paginate(min($request->integer('per_page', 15), 50));
        return SongResource::collection($songs);
    }
    public function store(StoreSongRequest $request)
    {
        $data=$request->validated(); if($request->hasFile('audio')) $data['audio_path']=$request->file('audio')->store('audio','public'); unset($data['audio']);
        return new SongResource(Song::create($data)->load('album.artist'));
    }
    public function show(Song $song) { return new SongResource($song->load('album.artist')); }
    public function update(UpdateSongRequest $request, Song $song)
    {
        $data=$request->validated(); if($request->hasFile('audio')) { if($song->audio_path) Storage::disk('public')->delete($song->audio_path); $data['audio_path']=$request->file('audio')->store('audio','public'); } unset($data['audio']); $song->update($data);
        return new SongResource($song->fresh()->load('album.artist'));
    }
    public function destroy(Song $song) { $song->delete(); return response()->json(['message'=>'Música removida com sucesso.']); }
}
