<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreProcessDefinitionRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            
            // Valida se steps é um array
            'steps' => 'required|array|min:1',

            'owner' => 'required|string|min:1',
            
            // Valida cada item do array steps
            'steps.*.ordem' => 'required|integer',
            'steps.*.setor' => 'required|string',
            
            // Valida o array de campos dentro de cada step
            'steps.*.campos' => 'required|array|min:1',
            'steps.*.campos.*.nome' => 'required|string',
            'steps.*.campos.*.tipo' => 'required|string',
            
            // Campos opcionais que dependem do contexto (como opções de select ou default)
            'steps.*.campos.*.obrigatorio' => 'boolean',
            'steps.*.campos.*.opcoes' => 'array',
            'steps.*.campos.*.default' => 'nullable'
        ];
    }

    public function authorize(): bool
    {
        return true;
    }

}
