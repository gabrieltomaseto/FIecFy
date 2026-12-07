<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;
class StoreAlbumRequest extends FormRequest
{
    public function authorize(): bool { return true; }
    public function rules(): array { return ['artist_id'=>['required','integer','exists:artists,id'],'title'=>['required','string','min:1','max:180'],'release_year'=>['nullable','integer','between:1900,2100'],'cover'=>['nullable','image','max:5120']]; }
}
