import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Hero } from "@/components/Hero";
import { Reasons } from "@/components/Reasons";
import { Timeline } from "@/components/Timeline";
import { Promises } from "@/components/Promises";
import { InteractiveApology } from "@/components/InteractiveApology";
import { Ending } from "@/components/Ending";
import { DoodleBackground } from "@/components/DoodleBackground";
import { motion, useScroll, useSpring } from "framer-motion";

const queryClient = new QueryClient();

function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="min-h-screen w-full relative overflow-x-hidden">
      <DoodleBackground />
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50"
        style={{ scaleX }}
      />
      <div className="max-w-5xl mx-auto px-6 py-12 md:py-24 space-y-32 md:space-y-48">
        <Hero />
        <Timeline />
        <Reasons />
        <Promises />
        <InteractiveApology />
        <Ending />
      </div>
    </main>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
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
