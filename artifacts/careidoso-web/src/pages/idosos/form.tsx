import { useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import {
  useCreateIdoso,
  useUpdateIdoso,
  getListIdososQueryKey,
  getGetIdososStatsQueryKey,
  getGetIdosoQueryKey,
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Idoso } from "@workspace/api-client-react";

interface IdosoFormData {
  nome: string;
  idade: number;
  dataNascimento: string;
  comorbidades: string;
  restricoes: string;
  observacoes: string;
}

interface IdosoFormProps {
  idoso?: Idoso;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function IdosoFormInline({ idoso, onSuccess, onCancel }: IdosoFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const createMutation = useCreateIdoso();
  const updateMutation = useUpdateIdoso();

  const isEditing = !!idoso;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<IdosoFormData>({
    defaultValues: {
      nome: idoso?.nome ?? "",
      idade: idoso?.idade ?? 60,
      dataNascimento: idoso?.dataNascimento ?? "",
      comorbidades: idoso?.comorbidades ?? "",
      restricoes: idoso?.restricoes ?? "",
      observacoes: idoso?.observacoes ?? "",
    },
  });

  useEffect(() => {
    if (idoso) {
      reset({
        nome: idoso.nome,
        idade: idoso.idade,
        dataNascimento: idoso.dataNascimento,
        comorbidades: idoso.comorbidades ?? "",
        restricoes: idoso.restricoes ?? "",
        observacoes: idoso.observacoes ?? "",
      });
    }
  }, [idoso, reset]);

  function onSubmit(data: IdosoFormData) {
    const payload = {
      nome: data.nome,
      idade: Number(data.idade),
      dataNascimento: data.dataNascimento,
      comorbidades: data.comorbidades || "",
      restricoes: data.restricoes || "",
      observacoes: data.observacoes || "",
    };

    if (isEditing && idoso) {
      updateMutation.mutate(
        { id: idoso.id, data: payload },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getListIdososQueryKey() });
            queryClient.invalidateQueries({ queryKey: getGetIdosoQueryKey(idoso.id) });
            queryClient.invalidateQueries({ queryKey: getGetIdososStatsQueryKey() });
            toast({ title: "Registro atualizado com sucesso." });
            onSuccess?.();
          },
          onError: () => toast({ title: "Erro ao atualizar registro.", variant: "destructive" }),
        }
      );
    } else {
      createMutation.mutate(
        { data: payload },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getListIdososQueryKey() });
            queryClient.invalidateQueries({ queryKey: getGetIdososStatsQueryKey() });
            toast({ title: "Idoso cadastrado com sucesso." });
            reset();
            onSuccess?.();
          },
          onError: () => toast({ title: "Erro ao cadastrar idoso.", variant: "destructive" }),
        }
      );
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2 space-y-1.5">
          <Label htmlFor="nome">Nome completo <span className="text-destructive">*</span></Label>
          <Input
            id="nome"
            placeholder="Ex: Maria Aparecida Silva"
            {...register("nome", { required: "Nome é obrigatório" })}
          />
          {errors.nome && <p className="text-xs text-destructive">{errors.nome.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="idade">Idade <span className="text-destructive">*</span></Label>
          <Input
            id="idade"
            type="number"
            min={60}
            max={120}
            placeholder="Ex: 72"
            {...register("idade", {
              required: "Idade é obrigatória",
              min: { value: 60, message: "Mínimo 60 anos" },
              max: { value: 120, message: "Máximo 120 anos" },
            })}
          />
          {errors.idade && <p className="text-xs text-destructive">{errors.idade.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="dataNascimento">Data de Nascimento <span className="text-destructive">*</span></Label>
          <Input
            id="dataNascimento"
            type="date"
            {...register("dataNascimento", { required: "Data de nascimento é obrigatória" })}
          />
          {errors.dataNascimento && <p className="text-xs text-destructive">{errors.dataNascimento.message}</p>}
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <Label htmlFor="comorbidades">Comorbidades</Label>
          <Textarea
            id="comorbidades"
            placeholder="Ex: Hipertensão, Diabetes Tipo 2, Artrite..."
            rows={2}
            {...register("comorbidades")}
          />
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <Label htmlFor="restricoes">Restrições</Label>
          <Textarea
            id="restricoes"
            placeholder="Ex: Sem glúten, alergia a penicilina..."
            rows={2}
            {...register("restricoes")}
          />
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <Label htmlFor="observacoes">Observações</Label>
          <Textarea
            id="observacoes"
            placeholder="Ex: Medicamento às 08h e 20h. Fisioterapia às segundas..."
            rows={3}
            {...register("observacoes")}
          />
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <Button type="submit" className="gap-2" disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>
          <Save size={16} />
          {isEditing ? "Salvar Alterações" : "Cadastrar Idoso"}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
}

export default function IdososForm() {
  const [, navigate] = useLocation();

  return (
    <div className="space-y-6 max-w-2xl animate-in fade-in duration-500">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate("/idosos")} className="gap-1 text-muted-foreground">
          <ArrowLeft size={16} /> Voltar
        </Button>
      </div>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Novo Registro</h1>
        <p className="text-muted-foreground text-sm mt-1">Preencha os dados do idoso abaixo</p>
      </div>
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Dados do Idoso</CardTitle>
        </CardHeader>
        <CardContent>
          <IdosoFormInline onSuccess={() => navigate("/idosos")} onCancel={() => navigate("/idosos")} />
        </CardContent>
      </Card>
    </div>
  );
}
