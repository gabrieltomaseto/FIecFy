<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;
class StoreArtistRequest extends FormRequest
{
    public function authorize(): bool { return true; }
    public function rules(): array { return ['name'=>['required','string','min:2','max:120'],'genre'=>['nullable','string','max:80'],'bio'=>['nullable','string','max:2000'],'image_url'=>['nullable','url','max:2048']]; }
}
