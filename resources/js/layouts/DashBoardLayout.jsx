import { Link, Outlet, useNavigate } from "react-router-dom";
import { FileCode, PlayCircle, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function DashboardLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-muted/40">
      {/* Sidebar */}
      <aside className="hidden w-64 border-r bg-background md:block">
        <div className="flex h-full flex-col gap-2">
          <div className="flex h-16 items-center px-6">
            <span className="text-lg font-bold tracking-tight text-primary">BPMS Core</span>
          </div>
          <Separator />
          <nav className="flex-1 px-4 py-4 space-y-2">
            <Link to="/definitions">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <FileCode size={20} /> Definições
              </Button>
            </Link>
            <Link to="/instances">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <PlayCircle size={20} /> Instâncias
              </Button>
            </Link>
          </nav>
          <div className="p-4 border-t">
            <Button variant="outline" className="w-full justify-start gap-2 text-destructive" onClick={handleLogout}>
              <LogOut size={20} /> Sair
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        {/* Topbar */}
        <header className="flex h-16 items-center border-b bg-background px-6 justify-between">
          <h2 className="text-sm font-medium text-muted-foreground">Sistema de Processos</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-muted rounded-full">
              <User size={16} />
              <span className="text-xs font-medium">Setor: TI</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
