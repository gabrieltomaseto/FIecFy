<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;
class StoreSongRequest extends FormRequest
{
    public function authorize(): bool { return true; }
    public function rules(): array { return ['album_id'=>['required','integer','exists:albums,id'],'title'=>['required','string','min:1','max:180'],'duration_seconds'=>['required','integer','min:1','max:36000'],'track_number'=>['nullable','integer','min:1','max:999'],'is_explicit'=>['sometimes','boolean'],'audio'=>['nullable','file','mimes:mp3,wav,ogg,aac,m4a','max:51200']]; }
}
