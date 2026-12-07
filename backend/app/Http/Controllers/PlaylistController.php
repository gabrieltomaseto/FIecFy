<?php
namespace App\Http\Controllers;
use App\Http\Requests\AttachSongRequest;
use App\Http\Requests\StorePlaylistRequest;
use App\Http\Requests\UpdatePlaylistRequest;
use App\Http\Resources\PlaylistResource;
use App\Models\Playlist;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
class PlaylistController extends Controller
{
    private function ownedPlaylist(int $id): Playlist { return request()->user()->playlists()->whereKey($id)->firstOrFail(); }
    public function index(Request $request)
    {
        $playlists=$request->user()->playlists()->with(['user','songs.album.artist'])->withCount('songs')->when($request->string('search')->trim()->value(),fn($query,$search)=>$query->where('name','like',"%{$search}%"))->latest()->paginate(min($request->integer('per_page',12),50));
        return PlaylistResource::collection($playlists);
    }
    public function store(StorePlaylistRequest $request)
    {
        $data=$request->validated(); $data['user_id']=$request->user()->id; if($request->hasFile('cover')) $data['cover_path']=$request->file('cover')->store('covers/playlists','public'); unset($data['cover']);
        return new PlaylistResource(Playlist::create($data)->load('user'));
    }
    public function show(int $playlist) { return new PlaylistResource($this->ownedPlaylist($playlist)->load(['user','songs.album.artist'])); }
    public function update(UpdatePlaylistRequest $request, int $playlist)
    {
        $model=$this->ownedPlaylist($playlist); $data=$request->validated(); if($request->hasFile('cover')) { if($model->cover_path) Storage::disk('public')->delete($model->cover_path); $data['cover_path']=$request->file('cover')->store('covers/playlists','public'); } unset($data['cover']); $model->update($data);
        return new PlaylistResource($model->fresh()->load(['user','songs.album.artist']));
    }
    public function destroy(int $playlist) { $this->ownedPlaylist($playlist)->delete(); return response()->json(['message'=>'Playlist movida para a lixeira.']); }
    public function restore(int $playlist) { $model=request()->user()->playlists()->withTrashed()->whereKey($playlist)->firstOrFail(); $model->restore(); return new PlaylistResource($model->fresh()->load(['user','songs.album.artist'])); }
    public function addSong(AttachSongRequest $request, int $playlist)
    {
        $model=$this->ownedPlaylist($playlist); $model->songs()->syncWithoutDetaching([$request->integer('song_id')=>['position'=>$request->integer('position') ?: null]]); return new PlaylistResource($model->fresh()->load(['user','songs.album.artist']));
    }
    public function removeSong(int $playlist, int $song) { $model=$this->ownedPlaylist($playlist); $model->songs()->detach($song); return new PlaylistResource($model->fresh()->load(['user','songs.album.artist'])); }
}
