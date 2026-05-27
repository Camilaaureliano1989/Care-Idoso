import { Link } from "wouter";
import { useListIdosos, useGetIdososStats } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, AlertCircle, Activity, Heart, ChevronRight, PlusCircle } from "lucide-react";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetIdososStats();
  const { data: idosos, isLoading: idososLoading } = useListIdosos();

  const recentes = idosos?.slice(-5).reverse() ?? [];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Painel Geral</h1>
          <p className="text-muted-foreground text-sm mt-1">Visão geral dos idosos cadastrados</p>
        </div>
        <Link href="/idosos/novo">
          <Button className="gap-2">
            <PlusCircle size={16} />
            Novo Registro
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total de Idosos"
          icon={<Users size={20} className="text-primary" />}
          value={stats?.total}
          loading={statsLoading}
          color="bg-primary/10"
        />
        <StatCard
          title="Com Comorbidades"
          icon={<Heart size={20} className="text-rose-500" />}
          value={stats?.comComorbidades}
          loading={statsLoading}
          color="bg-rose-50 dark:bg-rose-950"
        />
        <StatCard
          title="Com Restrições"
          icon={<AlertCircle size={20} className="text-amber-500" />}
          value={stats?.comRestricoes}
          loading={statsLoading}
          color="bg-amber-50 dark:bg-amber-950"
        />
        <StatCard
          title="Idade Média"
          icon={<Activity size={20} className="text-sky-500" />}
          value={stats?.idadeMedia != null ? `${stats.idadeMedia} anos` : undefined}
          loading={statsLoading}
          color="bg-sky-50 dark:bg-sky-950"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base font-semibold">Registros Recentes</CardTitle>
            <Link href="/idosos">
              <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground hover:text-foreground">
                Ver todos <ChevronRight size={14} />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {idososLoading ? (
              <div className="px-6 pb-4 space-y-3">
                {[...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : recentes.length === 0 ? (
              <div className="px-6 pb-6 text-center text-muted-foreground text-sm py-8">
                Nenhum idoso cadastrado ainda.
              </div>
            ) : (
              <ul className="divide-y divide-border">
                {recentes.map((idoso) => (
                  <li key={idoso.id} className="px-6 py-3 hover:bg-muted/40 transition-colors">
                    <Link href={`/idosos/${idoso.id}`} className="flex items-center justify-between group">
                      <div>
                        <p className="font-medium text-sm text-foreground group-hover:text-primary transition-colors">
                          {idoso.nome}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {idoso.idade} anos
                          {idoso.comorbidades ? ` · ${idoso.comorbidades.split(",")[0].trim()}` : ""}
                        </p>
                      </div>
                      <ChevronRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Atalhos</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-3">
            <Link href="/idosos">
              <div className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer group">
                <div className="bg-primary/10 p-2 rounded-md">
                  <Users size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Lista de Idosos</p>
                  <p className="text-xs text-muted-foreground">Ver, editar e remover registros</p>
                </div>
                <ChevronRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors ml-auto" />
              </div>
            </Link>
            <Link href="/idosos/novo">
              <div className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer group">
                <div className="bg-primary/10 p-2 rounded-md">
                  <PlusCircle size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Novo Registro</p>
                  <p className="text-xs text-muted-foreground">Cadastrar um novo idoso</p>
                </div>
                <ChevronRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors ml-auto" />
              </div>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({
  title,
  icon,
  value,
  loading,
  color,
}: {
  title: string;
  icon: React.ReactNode;
  value?: number | string;
  loading: boolean;
  color: string;
}) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-center gap-4">
          <div className={`p-2.5 rounded-lg ${color}`}>{icon}</div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{title}</p>
            {loading ? (
              <Skeleton className="h-7 w-12 mt-1" />
            ) : (
              <p className="text-2xl font-bold text-foreground mt-0.5">{value ?? "—"}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
