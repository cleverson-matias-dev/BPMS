<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property int $id
 * @property string $name
 * @property string $owner
 * @property array<array-key, mixed> $steps
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\ProcessInstance> $instances
 * @property-read int|null $instances_count
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessDefinition newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessDefinition newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessDefinition query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessDefinition whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessDefinition whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessDefinition whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessDefinition whereOwner($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessDefinition whereSteps($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ProcessDefinition whereUpdatedAt($value)
 * @mixin \Eloquent
 */
class ProcessDefinition extends Model
{
    protected $fillable = ['name', 'steps', 'owner'];

    protected $casts = ['steps' => 'array'];

    public function instances(): HasMany 
    {
        return $this->hasMany(ProcessInstance::class);
    }
}
