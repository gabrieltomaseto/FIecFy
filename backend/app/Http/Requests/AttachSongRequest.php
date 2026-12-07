<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;
class AttachSongRequest extends FormRequest
{
    public function authorize(): bool { return true; }
    public function rules(): array { return ['song_id'=>['required','integer','exists:songs,id'],'position'=>['nullable','integer','min:1']]; }
}
