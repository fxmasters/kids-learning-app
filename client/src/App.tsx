import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import StartScreen from "./pages/StartScreen";
import Alphabets from "./pages/Alphabets";
import Fruits from "./pages/Fruits";
import Animals from "./pages/Animals";
import Quizzes from "./pages/Quizzes";
import Flashcards from "./pages/Flashcards";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={StartScreen} />
      <Route path={"/home"} component={Home} />
      <Route path={"/alphabets"} component={Alphabets} />
      <Route path={"/fruits"} component={Fruits} />
      <Route path={"/animals"} component={Animals} />
      <Route path={"/quizzes"} component={Quizzes} />
      <Route path={"/flashcards"} component={Flashcards} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
