import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Edit, Trash2, Plus } from "lucide-react";
import api from "@/api/api";
import { DefinitionForm } from "@/components/DefinitionForm";

export function Definitions() {
  const [activeTab, setActiveTab] = useState("list");
  const [definitions, setDefinitions] = useState([]);
  const [editingData, setEditingData] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const user = JSON.parse(localStorage.getItem('user')) || { setor: "" };
  const setorFormatado = user.setor ? user.setor.charAt(0).toUpperCase() + user.setor.slice(1).toLowerCase() : "";

  const fetchDefinitions = async () => {
    try {
      const { data } = await api.get("/process_definition");
      setDefinitions(data.data);
    } catch (err) {
      console.error("Erro ao carregar definições", err);
      setDefinitions([]);
    }
  };

  useEffect(() => { fetchDefinitions(); }, []);

  const handleEdit = (def) => {
    setEditingData(def);
    setActiveTab("form");
  };

  const handleNew = () => {
    setEditingData(null);
    setActiveTab("form");
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/process_definition/${deleteId}`);
      setDefinitions(definitions.filter(d => d.id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      alert("Erro ao excluir");
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">
          Definição de Processos - <span className="text-primary">{setorFormatado}</span>
        </h1>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-transparent border-b w-full justify-start rounded-none h-auto p-0 mb-4">
          <TabsTrigger 
            value="list" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent shadow-none py-2 px-4"
          >
            Listar Existentes
          </TabsTrigger>
          <TabsTrigger 
            value="form"
            onClick={handleNew}
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent shadow-none py-2 px-4"
          >
            {editingData ? "Editar Definição" : "Nova Definição"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="list">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Processos do Setor</CardTitle>
              <Button onClick={handleNew} size="sm"><Plus className="w-4 h-4 mr-2"/> Novo</Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome do Processo</TableHead>
                    <TableHead>Etapas</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {definitions.map((def) => (
                    <TableRow key={def.id}>
                      <TableCell>
                        <div className="font-medium">{def.name}</div>
                        <div className="text-xs text-muted-foreground">
                          Criado em: {new Date(def.created_at).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                          {def.steps?.length || 0} etapas
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEdit(def)}><Edit className="h-4 w-4" /></Button>
                          <Button variant="destructive" size="sm" onClick={() => setDeleteId(def.id)}><Trash2 className="h-4 w-4" /></Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="form">
          <DefinitionForm
            data={editingData} 
            onSuccess={() => {
              fetchDefinitions();
              setActiveTab("list");
            }}
            onCancel={() => setActiveTab("list")}
          />
        </TabsContent>
      </Tabs>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir definição?</AlertDialogTitle>
            <AlertDialogDescription>Esta ação não pode ser desfeita.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive">Excluir</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
