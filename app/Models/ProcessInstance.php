<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property int $id
 * @property int $process_definition_id
 * @property int $current_step
 * @property string $status
 * @property array<array-key, mixed> $data
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\ProcessDefinition $definition
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\ProcessLog> $logs
 * @property-read int|null $logs_count
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessInstance newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessInstance newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessInstance query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessInstance whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessInstance whereCurrentStep($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessInstance whereData($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessInstance whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessInstance whereProcessDefinitionId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessInstance whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessInstance whereUpdatedAt($value)
 * @mixin \Eloquent
 */
class ProcessInstance extends Model
{
    protected $fillable = ['process_definition_id', 'next_step_name', 'current_step', 'status', 'data'];

    protected $casts = ['data' => 'array'];

    public function definition(): BelongsTo
    {
        return $this->belongsTo(ProcessDefinition::class, 'process_definition_id');
    }

    public function logs(): HasMany
    {
        return $this->hasMany(ProcessLog::class);
    }
}
