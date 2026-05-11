<?php

namespace App\Http\Controllers;

use App\Models\ProcessInstance;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProcessInstanceController extends Controller
{

    public function store(Request $request) 
    {

        $request->validate([
            'process_definition_id' => 'required|exists:process_definitions,id',
            'data' => 'required|array'
        ]);

        $instance = DB::transaction(function () use ($request) {
            
            $instance = ProcessInstance::create([
                'process_definition_id' => $request->process_definition_id,
                'next_step_name' => $request->next_step_name,
                'status' => 'active',
                'current_step' => 2,
                'data' => $request->data,
            ]);
            
            $instance->logs()->create([
                'user_id' => $request->user()->id,
                'action' => 'instance_created',
                'process_definition_id' => $request->process_definition_id,
                'step' => 1,
                'next_step' => 2,
                'description' => "Processo iniciado pelo setor " . $request->user()->setor,
                'data' => $request->data,
                'status' => 'active'
            ]);

            return $instance;
        });

        return response()->json($instance, 201);
    }

    public function list() 
    {
        $user = request()->user();

        $instances = ProcessInstance::join(
            'process_definitions', 
            'process_instances.process_definition_id', 
            '=', 'process_definitions.id', 
            'inner', 
            false
        )
        ->where('process_instances.status', 'active')
        ->where('process_instances.next_step_name', $user->setor)
        ->select([
            'process_instances.*',
            'process_instances.next_step_name as step_name',
            'process_definitions.steps'
        ])
        ->get()
        ->map(function ($instance) use ($user) {
        // Decodifica o JSON (se não houver cast na Model) e filtra o array
            $steps = is_array($instance->steps) ? $instance->steps : json_decode($instance->steps, true);
            
            // Substitui o array inteiro apenas pelo objeto do setor do usuário
            $instance->steps = collect($steps)->firstWhere('setor', $user->setor);
            
            return $instance;
        });

        return response()->json($instances->makeHidden('next_step_name'), 200);

    }

    public function update(Request $request, int $id)
    {
        

        DB::transaction(function () use($request, $id) {
            $user = $request->user();
            $instance = ProcessInstance::with('definition')->findOrFail($id);

            $currentData = $instance->data ?? [];
            $currentData[$user->setor] = $request->data;

            $definition = $instance->definition;
            $nextStep = collect($definition->steps)
                ->where('ordem', '>', $instance->current_step)
                ->sortBy('ordem')
                ->first();

            $updatePayload = [
                'data' => $currentData,
            ];

            if ($nextStep) {
                $updatePayload['current_step'] = $nextStep['ordem'];
                $updatePayload['next_step_name'] = $nextStep['setor'];
                $updatePayload['status'] = 'active';
            } else {
                $updatePayload['current_step'] = 0;
                $updatePayload['status'] = 'completed';
                $updatePayload['next_step_name'] = '-';
            }

            $instance->logs()->create([
                'user_id' => $request->user()->id,
                'action' => 'instance_updated',
                'process_definition_id' => $definition->id,
                'step' => $nextStep ? $nextStep['ordem'] - 1 : 0,
                'next_step' => $nextStep ? $nextStep['ordem'] : "-",
                'description' => "Processo atualizado pelo setor " . $request->user()->setor,
                'data' => $request->data,
                'status' => $nextStep ? 'active' : 'completed'
            ]);

            $instance->update($updatePayload);
        });

        
        return response()->json(['message' => 'Processo evoluído com sucesso!'], 200);
    }

}
