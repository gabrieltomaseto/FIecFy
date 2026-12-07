<?php
namespace App\Http\Controllers;
use App\Http\Requests\StoreArtistRequest;
use App\Http\Requests\UpdateArtistRequest;
use App\Http\Resources\ArtistResource;
use App\Models\Artist;
use Illuminate\Http\Request;
class ArtistController extends Controller
{
    public function index(Request $request)
    {
        $artists=Artist::query()->withCount('albums')->when($request->string('search')->trim()->value(),fn($query,$search)=>$query->where('name','like',"%{$search}%"))->orderBy('name')->paginate(min($request->integer('per_page',12),50));
        return ArtistResource::collection($artists);
    }
    public function store(StoreArtistRequest $request) { return new ArtistResource(Artist::create($request->validated())); }
    public function show(Artist $artist) { return new ArtistResource($artist->load(['albums.songs'])); }
    public function update(UpdateArtistRequest $request, Artist $artist) { $artist->update($request->validated()); return new ArtistResource($artist->fresh()->load('albums')); }
    public function destroy(Artist $artist) { $artist->delete(); return response()->json(['message'=>'Artista removido com sucesso.']); }
}
