import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";
import Index from "./pages/Index";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Reports from "./pages/Reports";
import Issues from "./pages/Issues";
import Analytics from "./pages/Analytics";
import Team from "./pages/Team";
import AuditLog from "./pages/AuditLog";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/" element={<ProtectedRoute allowedRoles={["director", "manager"]}><Index /></ProtectedRoute>} />
            <Route path="/projects" element={<ProtectedRoute allowedRoles={["director", "manager"]}><Projects /></ProtectedRoute>} />
            <Route path="/projects/:id" element={<ProtectedRoute allowedRoles={["director", "manager"]}><ProjectDetail /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute allowedRoles={["director", "manager"]}><Reports /></ProtectedRoute>} />
            <Route path="/issues" element={<ProtectedRoute allowedRoles={["director", "manager"]}><Issues /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute allowedRoles={["director", "manager"]}><Analytics /></ProtectedRoute>} />
            <Route path="/team" element={<ProtectedRoute allowedRoles={["director", "manager"]}><Team /></ProtectedRoute>} />
            <Route path="/audit" element={<ProtectedRoute allowedRoles={["director"]}><AuditLog /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
