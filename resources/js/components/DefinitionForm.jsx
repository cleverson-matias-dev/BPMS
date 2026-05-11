import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2, Layers, CheckCircle2 } from "lucide-react";
import api from "@/api/api";

export function DefinitionForm({ data, onSuccess, onCancel }) {
  const user = JSON.parse(localStorage.getItem('user')) || {};

  const { register, control, handleSubmit, reset } = useForm({
    defaultValues: {
      name: "",
      owner: user.setor,
      steps: [{ ordem: 1, setor: "", campos: [{ nome: "", tipo: "string", obrigatorio: true }] }]
    }
  });

  const { fields: stepFields, append: appendStep, remove: removeStep } = useFieldArray({
    control,
    name: "steps"
  });

  // Reseta o form sempre que a prop 'data' mudar (Editar vs Novo)
  useEffect(() => {
    if (data) {
      reset(data);
    } else {
      reset({
        name: "",
        owner: user.setor,
        steps: [{ ordem: 1, setor: "", campos: [{ nome: "", tipo: "string", obrigatorio: true }] }]
      });
    }
  }, [data, reset, user.setor]);

  const onSubmit = async (formData) => {
    try {
      if (data?.id) {
        await api.put(`/process_definition/${data.id}`, formData);
      } else {
        await api.post("/process_definition", formData);
      }
      onSuccess();
    } catch (error) {
      alert("Erro ao salvar definição.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Informações Gerais</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            <Label>Nome do Processo</Label>
            <Input {...register("name")} placeholder="Ex: Criar Produto" className="max-w-md" />
          </div>
          <div className="flex items-center gap-2 text-sm bg-muted/50 p-3 rounded-lg border border-muted w-fit">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-muted-foreground font-medium">
                Este processo pertence ao setor: 
            <span className="text-foreground font-bold capitalize ml-1">
                {user.setor}
            </span>
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold flex items-center gap-2"><Layers className="w-5 h-5"/> Fluxo de Etapas</h3>
          <Button type="button" variant="outline" onClick={() => appendStep({ ordem: stepFields.length + 1, setor: "", campos: [] })}>
            <Plus className="w-4 h-4 mr-2" /> Add Etapa
          </Button>
        </div>

        {stepFields.map((step, index) => (
          <Card key={step.id} className="border-l-4 border-l-primary">
            <CardHeader className="flex flex-row items-center justify-between bg-muted/20 py-2">
              <div className="flex items-center gap-4 flex-1">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-xs">{index + 1}</span>
                <Input {...register(`steps.${index}.setor`)} placeholder="Setor Responsável" className="max-w-xs bg-white h-8" />
              </div>
              <Button variant="ghost" size="icon" onClick={() => removeStep(index)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
            </CardHeader>
            <CardContent className="pt-4">
              <FieldsList stepIndex={index} control={control} register={register} />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1 lg:flex-none">
          <CheckCircle2 className="w-4 h-4 mr-2" /> {data ? "Atualizar" : "Salvar"} Definição
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button>
      </div>
    </form>
  );
}

function FieldsList({ stepIndex, control, register }) {
  const { fields, append, remove } = useFieldArray({ control, name: `steps.${stepIndex}.campos` });

  return (
    <div className="space-y-3">
      {fields.map((field, fIndex) => (
        <div key={field.id} className="flex gap-2 items-center">
          <Input {...register(`steps.${stepIndex}.campos.${fIndex}.nome`)} placeholder="Nome do campo" className="h-8" />
          <select {...register(`steps.${stepIndex}.campos.${fIndex}.tipo`)} className="h-8 rounded-md border border-input bg-transparent px-2 text-xs">
            <option value="string">Texto</option>
            <option value="decimal">Decimal</option>
            <option value="date">Data</option>
            <option value="boolean">Sim/Não</option>
          </select>
          <div className="flex items-center gap-1 min-w-[90px]">
             <input type="checkbox" {...register(`steps.${stepIndex}.campos.${fIndex}.obrigatorio`)} />
             <span className="text-[10px]">Obrigatório</span>
          </div>
          <Button variant="ghost" size="icon" onClick={() => remove(fIndex)}><Trash2 className="w-3 h-3 text-muted-foreground" /></Button>
        </div>
      ))}
      <Button type="button" variant="ghost" size="sm" className="text-xs h-7 text-primary" onClick={() => append({ nome: "", tipo: "string", obrigatorio: true })}>+ Campo</Button>
    </div>
  );
}
