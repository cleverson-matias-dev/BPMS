import { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, History, Activity, ArrowRight, User as UserIcon, FilterX } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import api from "@/api/api";

export function ProcessDashboard() {
  const [logs, setLogs] = useState([]);
  const [filterInstanceId, setFilterInstanceId] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const { data } = await api.get("/process_logs");
        setLogs(data);
      } catch (err) {
        console.error("Erro ao carregar logs", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  // 1. Filtragem de Dados
  const filteredLogs = useMemo(() => {
    if (!filterInstanceId) return logs;
    return logs.filter(log => log.process_instance_id.toString() === filterInstanceId);
  }, [logs, filterInstanceId]);

  // 2. Métricas para o Dashboard (KPIs)
  const stats = useMemo(() => {
    const totalActions = filteredLogs.length;
    const uniqueInstances = new Set(filteredLogs.map(l => l.process_instance_id)).size;
    const lastAction = filteredLogs[0]?.created_at;
    return { totalActions, uniqueInstances, lastAction };
  }, [filteredLogs]);

  // 3. Preparação de dados para o Gráfico (Ações por instância)
  const chartData = useMemo(() => {
    const counts = filteredLogs.reduce((acc, log) => {
      acc[log.process_instance_id] = (acc[log.process_instance_id] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts).map(([id, count]) => ({ id: `Instância ${id}`, count })).slice(0, 5);
  }, [filteredLogs]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Timeline de Processos</h1>
          <p className="text-muted-foreground">Monitore o ciclo de vida e evolução das instâncias.</p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Filtrar por ID da Instância..."
              className="pl-8 w-[250px]"
              value={filterInstanceId}
              onChange={(e) => setFilterInstanceId(e.target.value)}
            />
          </div>
          {filterInstanceId && (
            <Button variant="ghost" onClick={() => setFilterInstanceId("")}>
              <FilterX className="h-4 w-4 mr-2"/> Limpar
            </Button>
          )}
        </div>
      </div>

      {/* Cards de Métricas */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total de Interações</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalActions}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Instâncias Ativas</CardTitle>
            <History className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.uniqueInstances}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Última Atualização</CardTitle>
            <ClockIcon className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-sm font-medium">
              {stats.lastAction ? new Date(stats.lastAction).toLocaleString() : "---"}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-6">
        {/* Gráfico de Atividade */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Volume de Logs</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="id" hide />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Tabela de Logs */}
        <Card className="md:col-span-4">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <History className="w-5 h-5" /> Histórico Detalhado
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Instância</TableHead>
                  <TableHead>Ação / Descrição</TableHead>
                  <TableHead>Fluxo (Etapa)</TableHead>
                  <TableHead>Usuário</TableHead>
                  <TableHead>Data</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => (
                  <TableRow key={log.id} className={filterInstanceId ? "bg-primary/5" : ""}>
                    <TableCell>
                      <Button 
                        variant="link" 
                        className="p-0 h-auto font-mono text-xs" 
                        onClick={() => setFilterInstanceId(log.process_instance_id.toString())}
                      >
                        #{log.process_instance_id}
                      </Button>
                    </TableCell>
                    <TableCell>
                      <div className="font-semibold text-xs uppercase text-primary">{log.action}</div>
                      <div className="text-xs text-muted-foreground line-clamp-1">{log.description}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-xs">
                        <Badge variant="outline">{log.step}</Badge>
                        <ArrowRight className="w-3 h-3 text-muted-foreground" />
                        <Badge>{log.next_step}</Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-xs">
                        <UserIcon className="w-3 h-3" /> {log.user_id} 
                      </div>
                    </TableCell>
                    <TableCell className="text-xs whitespace-nowrap">
                      {new Date(log.created_at).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ClockIcon(props) {
  return (
    <svg {...props} xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  )
}
