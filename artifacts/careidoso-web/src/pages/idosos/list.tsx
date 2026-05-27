import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import {
  useListIdosos,
  useDeleteIdoso,
  getListIdososQueryKey,
  getGetIdososStatsQueryKey,
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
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
import { PlusCircle, Search, Pencil, Trash2, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function IdososList() {
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteName, setDeleteName] = useState("");
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: idosos, isLoading } = useListIdosos();
  const deleteMutation = useDeleteIdoso();

  const filtered = idosos?.filter((i) =>
    i.nome.toLowerCase().includes(search.toLowerCase())
  ) ?? [];

  function handleDeleteClick(id: number, nome: string) {
    setDeleteId(id);
    setDeleteName(nome);
  }

  function handleDeleteConfirm() {
    if (deleteId == null) return;
    deleteMutation.mutate(
      { id: deleteId },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListIdososQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetIdososStatsQueryKey() });
          toast({ title: "Idoso removido com sucesso." });
          setDeleteId(null);
        },
        onError: () => {
          toast({ title: "Erro ao remover idoso.", variant: "destructive" });
          setDeleteId(null);
        },
      }
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Lista de Idosos</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {idosos ? `${idosos.length} registro${idosos.length !== 1 ? "s" : ""}` : "Carregando..."}
          </p>
        </div>
        <Link href="/idosos/novo">
          <Button className="gap-2">
            <PlusCircle size={16} />
            Novo Registro
          </Button>
        </Link>
      </div>

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar por nome..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="rounded-xl border border-border overflow-hidden bg-card shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wider">ID</th>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wider">Nome</th>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wider hidden sm:table-cell">Idade</th>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wider hidden md:table-cell">Nascimento</th>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wider hidden lg:table-cell">Comorbidades</th>
              <th className="px-4 py-3 text-right font-semibold text-muted-foreground text-xs uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {isLoading ? (
              [...Array(4)].map((_, i) => (
                <tr key={i}>
                  <td colSpan={6} className="px-4 py-3">
                    <Skeleton className="h-8 w-full" />
                  </td>
                </tr>
              ))
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                  {search ? "Nenhum resultado encontrado." : "Nenhum idoso cadastrado."}
                </td>
              </tr>
            ) : (
              filtered.map((idoso) => (
                <tr
                  key={idoso.id}
                  className="hover:bg-muted/30 transition-colors group"
                >
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                      #{idoso.id}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground">{idoso.nome}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{idoso.idade} anos</td>
                  <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                    {idoso.dataNascimento ? new Date(idoso.dataNascimento + "T00:00:00").toLocaleDateString("pt-BR") : "—"}
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    {idoso.comorbidades ? (
                      <span className="truncate block max-w-[180px] text-muted-foreground text-xs" title={idoso.comorbidades}>
                        {idoso.comorbidades}
                      </span>
                    ) : (
                      <Badge variant="secondary" className="text-xs">Nenhuma</Badge>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1 opacity-70 group-hover:opacity-100 transition-opacity">
                      <Link href={`/idosos/${idoso.id}`}>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Eye size={14} />
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => navigate(`/idosos/${idoso.id}?edit=true`)}
                      >
                        <Pencil size={14} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 hover:text-destructive hover:bg-destructive/10"
                        onClick={() => handleDeleteClick(idoso.id, idoso.nome)}
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <AlertDialog open={deleteId !== null} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Deseja remover <strong>{deleteName}</strong>? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={handleDeleteConfirm}
            >
              Sim, remover
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
