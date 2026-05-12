import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Forward, Clock, Search } from "lucide-react";
import api from "@/api/api";
import { InstanceEvolutionForm } from "@/components/InstanceEvolutionForm";

export function Instances() {
  const [activeTab, setActiveTab] = useState("all");
  const [instances, setInstances] = useState([]);
  const [selectedInstance, setSelectedInstance] = useState(null);

  const fetchInstances = async () => {
    try {
      const { data } = await api.get("/process_instances");
      setInstances(data);
    } catch (err) {
      console.error("Erro ao buscar instâncias", err);
    }
  };

  useEffect(() => { fetchInstances(); }, []);

  const handleEvolve = (instance) => {
    setSelectedInstance(instance);
    setActiveTab("evolve");
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Instâncias em <span className="text-primary">Andamento</span>
        </h1>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-transparent border-b w-full justify-start rounded-none h-auto p-0 mb-4">
          <TabsTrigger value="all" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary shadow-none">
            Monitorar Todos
          </TabsTrigger>
          {selectedInstance && (
            <TabsTrigger value="evolve" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary shadow-none">
              Evoluir: #{selectedInstance.id}
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="all">
          <Card>
            <CardHeader><CardTitle>Processos Ativos</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Cliente (Data)</TableHead>
                    <TableHead>Etapa Atual</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {instances.map((ins) => (
                    <TableRow key={ins.id}>
                      <TableCell className="font-mono text-xs">#{ins.id}</TableCell>
                      <TableCell>
                        {/* Acessando dados dinâmicos do post original */}
                        <div className="font-medium">{Object.values(ins.data)[0]?.cliente || "N/A"}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3"/> {new Date(ins.created_at).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 capitalize">
                          {ins.step_name}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={ins.status === 'active' ? 'bg-green-500' : 'bg-slate-400'}>
                          {ins.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="secondary" onClick={() => handleEvolve(ins)}>
                          <Forward className="w-4 h-4 mr-2"/> Evoluir
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="evolve">
          {selectedInstance && (
            <InstanceEvolutionForm
              instance={selectedInstance} 
              onSuccess={() => {
                fetchInstances();
                setActiveTab("all");
                setSelectedInstance(null);
              }}
              onCancel={() => setActiveTab("all")}
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
