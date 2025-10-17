import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowLeft,
  BookOpen,
  FileText,
  Download,
  ExternalLink
} from "lucide-react";

export default function Resources() {
  const [, setLocation] = useLocation();

  const resources = [
    {
      title: "Documentation officielle MCP",
      description: "Documentation complète du Model Context Protocol",
      url: "https://modelcontextprotocol.io/",
      icon: <BookOpen className="h-6 w-6" />
    },
    {
      title: "Spécification MCP",
      description: "Spécification technique détaillée",
      url: "https://modelcontextprotocol.io/specification/2025-06-18/index",
      icon: <FileText className="h-6 w-6" />
    },
    {
      title: "SDK Python",
      description: "SDK officiel Python pour MCP",
      url: "https://github.com/modelcontextprotocol/python-sdk",
      icon: <FileText className="h-6 w-6" />
    },
    {
      title: "SDK .NET",
      description: "SDK officiel C# pour MCP",
      url: "https://devblogs.microsoft.com/dotnet/build-a-model-context-protocol-mcp-server-in-csharp/",
      icon: <FileText className="h-6 w-6" />
    }
  ];

  const cheatsheets = [
    {
      title: "Cheat Sheet Python",
      description: "Aide-mémoire pour FastMCP",
      downloadUrl: "#"
    },
    {
      title: "Cheat Sheet .NET",
      description: "Aide-mémoire pour MCP C# SDK",
      downloadUrl: "#"
    },
    {
      title: "JSON-RPC 2.0",
      description: "Référence rapide du protocole",
      downloadUrl: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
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

      <div className="container py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Ressources</h1>
          <p className="text-muted-foreground">
            Documentation, liens utiles et aide-mémoires pour approfondir vos connaissances
          </p>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">Documentation externe</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {resources.map((resource, index) => (
                <Card key={index} className="hover:border-primary/50 transition-all">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        {resource.icon}
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{resource.title}</CardTitle>
                        <CardDescription>{resource.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      variant="outline" 
                      className="w-full gap-2"
                      onClick={() => window.open(resource.url, "_blank")}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Consulter
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Aide-mémoires</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cheatsheets.map((sheet, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{sheet.title}</CardTitle>
                    <CardDescription>{sheet.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      variant="outline" 
                      className="w-full gap-2"
                      onClick={() => window.open(sheet.downloadUrl, "_blank")}
                    >
                      <Download className="h-4 w-4" />
                      Télécharger
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

