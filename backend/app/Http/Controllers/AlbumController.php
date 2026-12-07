<?php
namespace App\Http\Controllers;
use App\Http\Requests\StoreAlbumRequest;
use App\Http\Requests\UpdateAlbumRequest;
use App\Http\Resources\AlbumResource;
use App\Models\Album;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
class AlbumController extends Controller
{
    public function index(Request $request)
    {
        $albums=Album::query()->with('artist')->withCount('songs')->when($request->string('search')->trim()->value(),fn($query,$search)=>$query->where('title','like',"%{$search}%"))->orderByDesc('release_year')->paginate(min($request->integer('per_page',12),50));
        return AlbumResource::collection($albums);
    }
    public function store(StoreAlbumRequest $request)
    {
        $data=$request->validated(); if($request->hasFile('cover')) $data['cover_path']=$request->file('cover')->store('covers/albums','public'); unset($data['cover']);
        return new AlbumResource(Album::create($data)->load('artist'));
    }
    public function show(Album $album) { return new AlbumResource($album->load(['artist','songs'])); }
    public function update(UpdateAlbumRequest $request, Album $album)
    {
        $data=$request->validated(); if($request->hasFile('cover')) { if($album->cover_path) Storage::disk('public')->delete($album->cover_path); $data['cover_path']=$request->file('cover')->store('covers/albums','public'); } unset($data['cover']); $album->update($data);
        return new AlbumResource($album->fresh()->load('artist'));
    }
    public function destroy(Album $album) { $album->delete(); return response()->json(['message'=>'Álbum removido com sucesso.']); }
}
