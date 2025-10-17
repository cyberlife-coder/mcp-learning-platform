import { useLocation, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft,
  Code2,
  Download,
  ExternalLink,
  FileCode,

  Boxes
} from "lucide-react";
import { useEffect, useState } from "react";

interface Example {
  id: string;
  title: string;
  description: string;
  level: string;
  duration: string;
  path: string;
  files: string[];
  concepts: string[];
  tools: string[];
}

export default function Examples() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/examples/:lang/:id");
  const [examples, setExamples] = useState<{ python: Example[]; dotnet: Example[] }>({ 
    python: [], 
    dotnet: [] 
  });
  const [selectedLang, setSelectedLang] = useState<"python" | "dotnet">("python");
  const [selectedExample, setSelectedExample] = useState<Example | null>(null);

  useEffect(() => {
    // Charger les exemples depuis le fichier JSON
    fetch("/examples/index.json")
      .then(res => res.json())
      .then(data => {
        setExamples(data);
        
        // Si un exemple spécifique est demandé dans l'URL
        if (params?.lang && params?.id) {
          const lang = params.lang as "python" | "dotnet";
          const example = data[lang]?.find((ex: Example) => ex.id === `${lang}-${params.id}`);
          if (example) {
            setSelectedLang(lang);
            setSelectedExample(example);
          }
        }
      })
      .catch(err => console.error("Erreur chargement exemples:", err));
  }, [params]);

  const getLevelColor = (level: string) => {
    const levelLower = level.toLowerCase();
    if (levelLower.includes("débutant")) return "bg-green-500/10 text-green-500 border-green-500/20";
    if (levelLower.includes("intermédiaire")) return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    if (levelLower.includes("avancé")) return "bg-orange-500/10 text-orange-500 border-orange-500/20";
    return "bg-gray-500/10 text-gray-500 border-gray-500/20";
  };

  const handleExampleClick = (example: Example, lang: "python" | "dotnet") => {
    setSelectedExample(example);
    setSelectedLang(lang);
    const exampleNum = example.id.split("-")[1];
    setLocation(`/examples/${lang}/${exampleNum}`);
  };

  const handleDownload = (example: Example) => {
    // Simuler le téléchargement
    window.open(example.path, "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="container py-4">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour
          </Button>
        </div>
      </header>

      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Exemples de code</h1>
          <p className="text-muted-foreground">
            Explorez des exemples complets de serveurs MCP en Python et .NET Core
          </p>
        </div>

        <Tabs value={selectedLang} onValueChange={(v) => setSelectedLang(v as "python" | "dotnet")}>
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="python" className="gap-2">
              <Code2 className="h-4 w-4" />
              Python
            </TabsTrigger>
            <TabsTrigger value="dotnet" className="gap-2">
              <Boxes className="h-4 w-4" />
              .NET Core
            </TabsTrigger>
          </TabsList>

          <TabsContent value="python" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {examples.python.map((example) => (
                <Card 
                  key={example.id}
                  className="hover:border-primary/50 transition-all cursor-pointer group"
                  onClick={() => handleExampleClick(example, "python")}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Code2 className="h-8 w-8 text-primary" />
                      <Badge variant="outline" className={getLevelColor(example.level)}>
                        {example.level}
                      </Badge>
                    </div>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      {example.title}
                    </CardTitle>
                    <CardDescription>{example.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <FileCode className="h-4 w-4" />
                        {example.duration}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {example.concepts.slice(0, 3).map((concept, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {concept}
                          </Badge>
                        ))}
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full gap-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownload(example);
                        }}
                      >
                        <Download className="h-4 w-4" />
                        Télécharger
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="dotnet" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {examples.dotnet.map((example) => (
                <Card 
                  key={example.id}
                  className="hover:border-primary/50 transition-all cursor-pointer group"
                  onClick={() => handleExampleClick(example, "dotnet")}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Code2 className="h-8 w-8 text-primary" />
                      <Badge variant="outline" className={getLevelColor(example.level)}>
                        {example.level}
                      </Badge>
                    </div>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      {example.title}
                    </CardTitle>
                    <CardDescription>{example.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <FileCode className="h-4 w-4" />
                        {example.duration}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {example.concepts.slice(0, 3).map((concept, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {concept}
                          </Badge>
                        ))}
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full gap-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownload(example);
                        }}
                      >
                        <Download className="h-4 w-4" />
                        Télécharger
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Detailed View */}
        {selectedExample && (
          <Card className="mt-8">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl mb-2">{selectedExample.title}</CardTitle>
                  <CardDescription>{selectedExample.description}</CardDescription>
                </div>
                <Button variant="outline" className="gap-2" onClick={() => handleDownload(selectedExample)}>
                  <ExternalLink className="h-4 w-4" />
                  Voir le code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Concepts abordés</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedExample.concepts.map((concept, idx) => (
                      <Badge key={idx} variant="secondary">{concept}</Badge>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2">Tools implémentés</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedExample.tools.map((tool, idx) => (
                      <Badge key={idx} variant="outline">{tool}</Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Fichiers inclus</h3>
                  <ul className="space-y-1">
                    {selectedExample.files.map((file, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <FileCode className="h-4 w-4" />
                        {file}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

