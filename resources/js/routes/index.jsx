// resources/js/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthLayout } from '@/layouts/AuthLayout';
import { DashboardLayout } from '@/layouts/DashBoardLayout';
import Login from '@/pages/Login';
import { Instances } from '@/pages/Instances';
import { Definitions } from '@/pages/Definitions';
import { ProcessDashboard } from '@/pages/ProcessDashBoard';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Grupo de Login */}
        <Route element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
        </Route>

        {/* Grupo do Dashboard */}
        <Route path="/" element={<DashboardLayout />}>
          {/* Use index para a rota raiz do grupo ou defina sem a barra inicial */}
          <Route index element={<ProcessDashboard />} />
          <Route path="instances" element={<Instances />} />
          <Route path="definitions" element={<Definitions />} />
          {/* Se tiver definições: <Route path="definitions" element={<Definitions />} /> */}
        </Route>

        {/* Rota de Fallback interna */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
