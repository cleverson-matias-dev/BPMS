// src/layouts/AuthLayout.jsx
import { Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Lado Esquerdo - Branding */}
<div className="relative hidden flex-col bg-muted p-10 text-white lg:flex dark:border-r h-full">
  <div className="absolute inset-0 bg-primary" /> 
  
  {/* Logo no Topo */}
  <div className="relative z-20 flex items-center text-lg font-medium">
    <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-6 w-6" > <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" /> </svg> 
    BPMS Enterprise
  </div>

  {/* ELEMENTO CENTRAL - Preenche o vazio */}
  <div className="relative z-20 m-auto flex flex-col items-center text-center">
    <div className="rounded-full bg-white/10 p-6 mb-4">
       {/* Um ícone grande ou ilustração */}
       <svg className="w-24 h-24 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
       </svg>
    </div>
    <h2 className="text-3xl font-bold tracking-tight">Gestão Inteligente</h2>
    <p className="text-white/60 max-w-[300px]">Otimize o fluxo de trabalho do seu setor em poucos cliques.</p>
  </div>

  {/* Frase no Rodapé */}
  <div className="relative z-20 mt-auto">
    <blockquote className="space-y-2">
      <p className="text-lg">"A automação nunca foi tão simples."</p>
      <footer className="text-sm font-light italic">Versão 2.0.4</footer>
    </blockquote>
  </div>
</div>


      {/* Lado Direito - Formulário */}
      <div className="flex items-center justify-center p-8 bg-background">
        <div className="mx-auto w-full max-w-sm">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
