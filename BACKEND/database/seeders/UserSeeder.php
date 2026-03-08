<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('users')->insert([
            [
                'nom' => 'Admin',
                'email' => 'admin@gmail.com',
                'mot_de_passe' => Hash::make('admin123'),
                'role' => 'admin',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'nom' => 'Responsable',
                'email' => 'responsable@gmail.com',
                'mot_de_passe' => Hash::make('resp123'),
                'role' => 'responsable',
                'created_at' => now(),
                'updated_at' => now()
            ],
        ]);
    }
}
