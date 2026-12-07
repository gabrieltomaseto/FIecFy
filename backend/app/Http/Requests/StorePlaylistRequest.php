<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;
class StorePlaylistRequest extends FormRequest
{
    public function authorize(): bool { return true; }
    public function rules(): array { return ['name'=>['required','string','min:1','max:120'],'description'=>['nullable','string','max:1000'],'cover'=>['nullable','image','max:5120']]; }
}
