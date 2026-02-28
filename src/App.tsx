import personalInfo from "@/data/personal-info.json";
import { Button } from "@/components/ui/button";

function App() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-4xl font-bold tracking-tight">{personalInfo.greeting}</h1>
      <p className="text-muted-foreground">{personalInfo.tagline}</p>
      <Button>{personalInfo.name}</Button>
    </div>
  );
}

export default App;
