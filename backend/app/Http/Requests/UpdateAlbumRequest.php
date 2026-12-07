<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateAlbumRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'artist_id' => ['sometimes', 'integer', 'exists:artists,id'],
            'title' => ['sometimes', 'string', 'min:1', 'max:180'],
            'release_year' => ['sometimes', 'nullable', 'integer', 'between:1900,2100'],
            'cover' => ['sometimes', 'nullable', 'image', 'max:5120'],
        ];
    }
}
