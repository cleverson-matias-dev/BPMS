<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property int $id
 * @property string $action
 * @property int $user_id
 * @property int $process_instance_id
 * @property int $step
 * @property int $next_step
 * @property string $description
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\ProcessInstance $processInstance
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessLog newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessLog newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessLog query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessLog whereAction($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessLog whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessLog whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessLog whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessLog whereNextStep($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessLog whereProcessInstanceId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessLog whereStep($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessLog whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessLog whereUserId($value)
 * @mixin \Eloquent
 */
class ProcessLog extends Model
{
    protected $fillable = ['user_id', 'process_instance_id', 'step', 'action', 'next_step', 'description'];

    public function processInstance(): BelongsTo
    {
        return $this->belongsTo(ProcessInstance::class, 'process_instance_id');
    }
}
