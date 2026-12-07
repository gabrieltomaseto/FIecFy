<?php
namespace App\Http\Resources;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
class PlaylistResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return ['id'=>$this->id,'name'=>$this->name,'description'=>$this->description,'cover_url'=>$this->cover_url,'songs_count'=>$this->when(isset($this->songs_count),$this->songs_count),'songs'=>SongResource::collection($this->whenLoaded('songs')),'owner'=>new UserResource($this->whenLoaded('user')),'created_at'=>$this->created_at?->toISOString()];
    }
}
