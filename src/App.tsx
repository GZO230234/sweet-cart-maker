import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Outlet} from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";
import { Header } from "@/components/Header";
import Index from "./pages/Index";
import { ProductPage } from "./pages/ProductPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { AboutPage } from "./pages/AboutPage";
import { AdminPage } from "./pages/AdminPage";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/LoginPage";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { PayPalScriptProvider } from "@paypal/react-paypal-js"

const queryClient = new QueryClient();

const MainLayout = () => (
  <>
    <Header />
    <Outlet /> 
  </>
);

const initialOptions = {
  clientId: "AVeHvb4UZmFN9UDGeF_a9Njx7W4F--gnNaq0f9AUuZZkl6g0OTOen0z08gImXOI33vYBI9HDIypwdyNJ",
  currency: "MXN",
  intent: "capture",
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CartProvider>
        <PayPalScriptProvider options={initialOptions}>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          {/* 3. ESTRUCTURA DE RUTAS CORREGIDA */}
          <Routes>
            {/* Rutas que NO tienen el Header (Login y Admin) */}
            <Route path="/login" element={<LoginPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/admin" element={<AdminPage />} />
            </Route>

            {/* Rutas que SÍ tienen el Header */}
            {/* Usamos 'MainLayout' como un "route wrapper" */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Index />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/about" element={<AboutPage />} />
            </Route>

            {/* Ruta 404 (catch-all) al final */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        </PayPalScriptProvider>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;