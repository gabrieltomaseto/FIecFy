<?php
namespace Database\Factories;
use App\Models\Artist;
use Illuminate\Database\Eloquent\Factories\Factory;
class AlbumFactory extends Factory
{
    public function definition(): array { return ['artist_id'=>Artist::factory(),'title'=>$this->faker->sentence(3),'release_year'=>$this->faker->numberBetween(2018,2026),'cover_path'=>null]; }
}
