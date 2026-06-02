import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import SharedHosting from "@/pages/SharedHosting";
import VpsUnmanaged from "@/pages/VpsUnmanaged";
import VpsManaged from "@/pages/VpsManaged";
import VpsWindows from "@/pages/VpsWindows";
import Servers from "@/pages/Servers";
import WebDesign from "@/pages/WebDesign";
import Ecommerce from "@/pages/Ecommerce";
import DigitalMarketing from "@/pages/DigitalMarketing";
import Contact from "@/pages/Contact";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/sharedhosting" component={SharedHosting} />
          <Route path="/vps-unmanaged" component={VpsUnmanaged} />
          <Route path="/vps-managed" component={VpsManaged} />
          <Route path="/vps-windows" component={VpsWindows} />
          <Route path="/servers-managed" component={Servers} />
          <Route path="/web-design" component={WebDesign} />
          <Route path="/e-commerce" component={Ecommerce} />
          <Route path="/digital-marketing" component={DigitalMarketing} />
          <Route path="/contact" component={Contact} />
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
