import { useLocation } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, Circle, Home } from "lucide-react";
import { cn } from "@/lib/utils";

interface Module {
  id: number;
  title: string;
  level: string;
  duration: string;
}

interface ModuleSidebarProps {
  currentModuleId: number;
  completedModules?: number[];
}

export default function ModuleSidebar({ currentModuleId, completedModules = [] }: ModuleSidebarProps) {
  const [, setLocation] = useLocation();

  const modules: Module[] = [
    { id: 1, title: "Introduction au MCP", level: "Débutant", duration: "15 min" },
    { id: 2, title: "Architecture et concepts", level: "Débutant", duration: "20 min" },
    { id: 3, title: "Protocole JSON-RPC 2.0", level: "Intermédiaire", duration: "25 min" },
    { id: 4, title: "Transport Layer", level: "Intermédiaire", duration: "20 min" },
    { id: 5, title: "Primitive Tools - Théorie", level: "Intermédiaire", duration: "25 min" },
    { id: 6, title: "Tools - Pratique Python", level: "Pratique", duration: "45 min" },
    { id: 7, title: "Tools - Pratique .NET", level: "Pratique", duration: "45 min" },
    { id: 8, title: "Resources", level: "Intermédiaire", duration: "40 min" },
    { id: 9, title: "Prompts", level: "Intermédiaire", duration: "40 min" },
    { id: 10, title: "Projet complet", level: "Avancé", duration: "90 min" }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Débutant": return "bg-green-500/10 text-green-500";
      case "Intermédiaire": return "bg-blue-500/10 text-blue-500";
      case "Pratique": return "bg-purple-500/10 text-purple-500";
      case "Avancé": return "bg-orange-500/10 text-orange-500";
      default: return "bg-gray-500/10 text-gray-500";
    }
  };

  return (
    <div className="w-80 border-r bg-card h-screen sticky top-0 flex flex-col">
      <div className="p-4 border-b">
        <Button
          variant="ghost"
          onClick={() => setLocation("/")}
          className="w-full justify-start gap-2"
        >
          <Home className="h-4 w-4" />
          Retour à l'accueil
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-2">
          <h2 className="font-semibold text-sm text-muted-foreground mb-4">
            MODULES
          </h2>
          {modules.map((module) => {
            const isCompleted = completedModules.includes(module.id);
            const isCurrent = module.id === currentModuleId;

            return (
              <button
                key={module.id}
                onClick={() => setLocation(`/module/${module.id}`)}
                className={cn(
                  "w-full text-left p-3 rounded-lg transition-all",
                  "hover:bg-accent",
                  isCurrent && "bg-accent border-2 border-primary"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-muted-foreground">
                        Module {module.id}
                      </span>
                      <Badge variant="outline" className={cn("text-xs", getLevelColor(module.level))}>
                        {module.level}
                      </Badge>
                    </div>
                    <p className={cn(
                      "text-sm font-medium line-clamp-2",
                      isCurrent && "text-primary"
                    )}>
                      {module.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {module.duration}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </ScrollArea>

      <div className="p-4 border-t">
        <div className="text-sm text-muted-foreground">
          Progression : {completedModules.length} / {modules.length}
        </div>
        <div className="w-full bg-secondary rounded-full h-2 mt-2">
          <div
            className="bg-primary h-2 rounded-full transition-all"
            style={{ width: `${(completedModules.length / modules.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

