<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProcessDefinitionRequest;
use App\Models\ProcessDefinition;

class ProcessDefinitionController extends Controller
{
    public function index() {
        $user = request()->user();
        $processes = ProcessDefinition::query()->where('owner', $user->setor)->get();

        return response()->json([
            'message' => 'Lista recuperada com sucesso',
            'count' => $processes->count(),
            'data' => $processes
        ], 200);
    }

    public function save(StoreProcessDefinitionRequest $request) {
        
        $process = ProcessDefinition::create($request->validated());

        return response()->json($process, 201);
    }

    public function update(StoreProcessDefinitionRequest $request, int $id) {
        $definition = ProcessDefinition::findorFail($id);

        $hasActiveChildren = $definition->instances()
            ->where('status', '!=', 'finished')
            ->exists();

        if($hasActiveChildren) {
            return response()->json([
                'error' => 'Não é permitido alterar a definição.',
                'message' => 'Existem processos ativos utilizando esta estrutura. Aguarde a conclusão ou cancele-os.'
            ], 422);
        }

        $definition->update($request->validated());

        return response()->json($definition);
    }

    public function delete(int $id) 
    {
        $definition = ProcessDefinition::findOrFail($id);

        if ($definition->instances()->where('status', '!=', 'finished')->exists()) {
            return response()->json([
                'error' => 'Conflito de integridade',
                'message' => 'Não é possível excluir: existem instâncias deste processo em andamento.'
            ], 422);
        }

        $definition->delete();

        return response()->json([
            'message' => 'Definição de processo excluída com sucesso!'
        ], 200); 
    }

}
