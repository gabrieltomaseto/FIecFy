<?php
namespace Database\Factories;
use Illuminate\Database\Eloquent\Factories\Factory;
class ArtistFactory extends Factory
{
    public function definition(): array { return ['name'=>$this->faker->unique()->name(),'genre'=>$this->faker->randomElement(['Pop','Indie','Hip-hop','Eletrônica','MPB','Rock']),'bio'=>$this->faker->paragraph(),'image_url'=>'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800','created_at'=>now(),'updated_at'=>now()]; }
}
