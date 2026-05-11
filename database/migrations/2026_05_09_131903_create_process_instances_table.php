<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('process_instances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('process_definition_id')
                  ->constrained()
                  ->cascadeOnDelete();
            $table->integer('current_step')->default(1);
            $table->string('next_step_name', 80);
            $table->string('status', 80)->default('active');
            $table->json('data');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('process_instances');
    }
};
