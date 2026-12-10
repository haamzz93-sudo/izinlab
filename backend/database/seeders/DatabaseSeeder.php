<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $sqlPath = database_path('unsmadiun_izinlab.sql');

        if (file_exists($sqlPath) && DB::getDriverName() === 'mysql') {
            DB::unprepared(file_get_contents($sqlPath));
            $this->command?->info('Imported unsmadiun_izinlab.sql');
            return;
        }

        if (! file_exists($sqlPath)) {
            $this->command?->warn('unsmadiun_izinlab.sql not found.');
        } elseif (DB::getDriverName() !== 'mysql') {
            $this->command?->warn('unsmadiun_izinlab.sql requires MySQL driver (current: ' . DB::getDriverName() . ').');
        }
    }
}
