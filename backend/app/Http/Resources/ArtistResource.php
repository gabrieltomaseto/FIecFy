<?php
namespace App\Http\Resources;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
class ArtistResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return ['id'=>$this->id,'name'=>$this->name,'genre'=>$this->genre,'bio'=>$this->bio,'image_url'=>$this->image_url,'albums_count'=>$this->when(isset($this->albums_count),$this->albums_count),'albums'=>AlbumResource::collection($this->whenLoaded('albums'))];
    }
}
