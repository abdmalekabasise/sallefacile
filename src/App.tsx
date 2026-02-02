import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import FormsListPage from "./pages/dashboard/FormsListPage";
import FormBuilderPage from "./pages/dashboard/FormBuilderPage";
import SubmissionsPage from "./pages/dashboard/SubmissionsPage";
import TeamPage from "./pages/dashboard/TeamPage";
import AnalyticsPage from "./pages/dashboard/AnalyticsPage";
import SettingsPage from "./pages/dashboard/SettingsPage";
import ClientFormPage from "./pages/client/ClientFormPage";
import CounterPage from "./pages/counter/CounterPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Client form (public, no auth) */}
          <Route path="/form/:formId" element={<ClientFormPage />} />
          <Route path="/f/:shortCode" element={<ClientFormPage />} />
          
          {/* Dashboard routes (will require auth later) */}
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/dashboard/forms" element={<FormsListPage />} />
          <Route path="/dashboard/forms/new" element={<FormBuilderPage />} />
          <Route path="/dashboard/forms/:formId" element={<FormBuilderPage />} />
          <Route path="/dashboard/submissions" element={<SubmissionsPage />} />
          <Route path="/dashboard/team" element={<TeamPage />} />
          <Route path="/dashboard/analytics" element={<AnalyticsPage />} />
          <Route path="/dashboard/settings" element={<SettingsPage />} />
          
          {/* Counter/Employee view */}
          <Route path="/counter" element={<CounterPage />} />
          
          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
