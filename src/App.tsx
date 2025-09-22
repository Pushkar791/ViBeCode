import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ChaosProvider } from "./contexts/ChaosContext";
import { ChaosBackground } from "./components/ChaosBackground";
import { Sidebar } from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import BiasAnalysis from "./pages/BiasAnalysis";
import MediaAnalysis from "./pages/MediaAnalysis";
import Trends from "./pages/Trends";
import BudgetAnalyzer from "./pages/BudgetAnalyzer";
import StartupTracker from "./pages/StartupTracker";
import AudioVideoAnalysis from "./pages/AudioVideoAnalysis";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import "./styles/chaos-effects.css";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ChaosProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ChaosBackground className="flex h-screen">
            <Sidebar />
            <main className="flex-1 overflow-auto">
              <div className="container mx-auto p-6">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/analyze" element={<BiasAnalysis />} />
                  <Route path="/media" element={<MediaAnalysis />} />
                  <Route path="/trends" element={<Trends />} />
                  <Route path="/budget" element={<BudgetAnalyzer />} />
                  <Route path="/startups" element={<StartupTracker />} />
                  <Route path="/audio-video" element={<AudioVideoAnalysis />} />
                  <Route path="/profile" element={<Index />} />
                  <Route path="/settings" element={<Index />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </div>
            </main>
          </ChaosBackground>
        </BrowserRouter>
      </ChaosProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
