<?php
namespace Database\Factories;
use App\Models\Album;
use Illuminate\Database\Eloquent\Factories\Factory;
class SongFactory extends Factory
{
    public function definition(): array { return ['album_id'=>Album::factory(),'title'=>$this->faker->sentence(3),'duration_seconds'=>$this->faker->numberBetween(150,330),'track_number'=>$this->faker->numberBetween(1,12),'audio_path'=>null,'is_explicit'=>$this->faker->boolean(15)]; }
}
