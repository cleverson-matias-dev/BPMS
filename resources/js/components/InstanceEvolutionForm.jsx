import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, ChevronLeft } from "lucide-react";
import api from "@/api/api";

export function InstanceEvolutionForm({ instance, onSuccess, onCancel }) {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (formData) => {
    try {
      // O PATCH envia o objeto 'data' com as respostas dos campos
      await api.patch(`/process_instances/${instance.id}`, { data: formData });
      onSuccess();
    } catch (err) {
      alert("Erro ao evoluir processo");
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <Button variant="ghost" size="sm" onClick={onCancel}>
        <ChevronLeft className="w-4 h-4 mr-2"/> Voltar para lista
      </Button>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card className="border-t-4 border-t-primary">
          <CardHeader>
            <CardTitle>Executar Etapa: {instance.step_name}</CardTitle>
            <CardDescription>Setor Responsável: <span className="capitalize font-bold">{instance.steps.setor}</span></CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {instance.steps.campos.map((campo) => (
              <div key={campo.nome} className="grid gap-2">
                <Label className="capitalize">
                  {campo.nome.replace("_", " ")}
                  {campo.obrigatorio && <span className="text-destructive ml-1">*</span>}
                </Label>
                
                {campo.tipo === "select" ? (
                  <select 
                    {...register(campo.nome, { required: campo.obrigatorio })}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Selecione...</option>
                    {campo.opcoes?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                ) : (
                  <Input 
                    type={campo.tipo === "date" ? "date" : campo.tipo === "decimal" ? "number" : "text"} 
                    step={campo.tipo === "decimal" ? "0.01" : undefined}
                    {...register(campo.nome, { required: campo.obrigatorio })}
                  />
                )}
                {errors[campo.nome] && <span className="text-xs text-destructive">Campo obrigatório</span>}
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button type="submit" className="flex-1">
            <CheckCircle2 className="w-4 h-4 mr-2"/> Concluir Etapa e Enviar
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>Cancelar</Button>
        </div>
      </form>
    </div>
  );
}
