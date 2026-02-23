import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Index from "./pages/Index";
import InvestPage from "./pages/Invest";
import LaunchVenture from "./pages/LaunchVenture";
import EventsPage from "./pages/Events";
import ProfilePage from "./pages/Profile";
import MembershipPage from "./pages/Membership";
import ConnectPage from "./pages/Connect";
import NotFound from "./pages/NotFound";
// testing github desktop
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/invest" element={<InvestPage />} />
          <Route path="/launch" element={<LaunchVenture />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/connect" element={<ConnectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
