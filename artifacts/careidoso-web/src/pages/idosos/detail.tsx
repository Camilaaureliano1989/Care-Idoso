import { useState } from "react";
import { useLocation, useParams, useSearch } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import {
  useGetIdoso,
  useDeleteIdoso,
  getListIdososQueryKey,
  getGetIdososStatsQueryKey,
  getGetIdosoQueryKey,
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ArrowLeft, Pencil, Trash2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { IdosoFormInline } from "./form";

export default function IdosoDetail() {
  const params = useParams<{ id: string }>();
  const search = useSearch();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const id = Number(params.id);
  const isEditMode = search.includes("edit=true");
  const [editing, setEditing] = useState(isEditMode);
  const [showDelete, setShowDelete] = useState(false);

  const { data: idoso, isLoading } = useGetIdoso(id, {
    query: { enabled: !!id, queryKey: getGetIdosoQueryKey(id) },
  });

  const deleteMutation = useDeleteIdoso();

  function handleDelete() {
    deleteMutation.mutate(
      { id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListIdososQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetIdososStatsQueryKey() });
          toast({ title: "Idoso removido com sucesso." });
          navigate("/idosos");
        },
        onError: () => toast({ title: "Erro ao remover idoso.", variant: "destructive" }),
      }
    );
  }

  return (
    <div className="space-y-6 max-w-2xl animate-in fade-in duration-500">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate("/idosos")} className="gap-1 text-muted-foreground">
          <ArrowLeft size={16} /> Voltar
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-48 w-full" />
        </div>
      ) : !idoso ? (
        <div className="text-center py-12 text-muted-foreground">
          Idoso não encontrado.
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{idoso.nome}</h1>
              <p className="text-muted-foreground text-sm mt-1">
                {idoso.idade} anos &middot; Nascimento:{" "}
                {idoso.dataNascimento
                  ? new Date(idoso.dataNascimento + "T00:00:00").toLocaleDateString("pt-BR")
                  : "—"}
              </p>
            </div>
            <div className="flex gap-2">
              {editing ? (
                <Button variant="outline" size="sm" className="gap-1" onClick={() => setEditing(false)}>
                  <X size={14} /> Cancelar
                </Button>
              ) : (
                <>
                  <Button variant="outline" size="sm" className="gap-1" onClick={() => setEditing(true)}>
                    <Pencil size={14} /> Editar
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 text-destructive border-destructive/30 hover:bg-destructive/10"
                    onClick={() => setShowDelete(true)}
                  >
                    <Trash2 size={14} /> Remover
                  </Button>
                </>
              )}
            </div>
          </div>

          {editing ? (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Editar Registro</CardTitle>
              </CardHeader>
              <CardContent>
                <IdosoFormInline
                  idoso={idoso}
                  onSuccess={() => setEditing(false)}
                  onCancel={() => setEditing(false)}
                />
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoCard
                title="Comorbidades"
                value={idoso.comorbidades}
                empty="Nenhuma comorbidade registrada"
                accent="rose"
              />
              <InfoCard
                title="Restrições"
                value={idoso.restricoes}
                empty="Nenhuma restrição registrada"
                accent="amber"
              />
              <div className="sm:col-span-2">
                <InfoCard
                  title="Observações"
                  value={idoso.observacoes}
                  empty="Nenhuma observação registrada"
                  accent="sky"
                />
              </div>
            </div>
          )}
        </>
      )}

      <AlertDialog open={showDelete} onOpenChange={setShowDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Deseja remover <strong>{idoso?.nome}</strong>? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={handleDelete}
            >
              Sim, remover
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function InfoCard({
  title,
  value,
  empty,
  accent,
}: {
  title: string;
  value?: string | null;
  empty: string;
  accent: "rose" | "amber" | "sky";
}) {
  const accentMap = {
    rose: "border-l-rose-400 bg-rose-50 dark:bg-rose-950/30",
    amber: "border-l-amber-400 bg-amber-50 dark:bg-amber-950/30",
    sky: "border-l-sky-400 bg-sky-50 dark:bg-sky-950/30",
  };

  return (
    <div className={`rounded-lg border border-border border-l-4 p-4 ${accentMap[accent]}`}>
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">{title}</p>
      {value ? (
        <p className="text-sm text-foreground leading-relaxed">{value}</p>
      ) : (
        <Badge variant="secondary" className="text-xs font-normal">{empty}</Badge>
      )}
    </div>
  );
}
