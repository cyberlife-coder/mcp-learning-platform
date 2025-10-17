import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import { 
  BookOpen, 
  Code2, 
  Rocket, 
  Zap, 
  CheckCircle2,
  ArrowRight,
  Terminal,
  Database,
  Workflow
} from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: "Apprentissage progressif",
      description: "10 modules structurés du niveau débutant à avancé"
    },
    {
      icon: <Code2 className="h-6 w-6" />,
      title: "Exemples pratiques",
      description: "Code complet en Python et .NET Core 8/9"
    },
    {
      icon: <Terminal className="h-6 w-6" />,
      title: "Exercices interactifs",
      description: "Testez votre code directement dans le navigateur"
    },
    {
      icon: <Workflow className="h-6 w-6" />,
      title: "Projets réels",
      description: "Créez des serveurs MCP fonctionnels"
    }
  ];

  const modules = [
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
      case "Débutant": return "bg-green-500/10 text-green-500 border-green-500/20";
      case "Intermédiaire": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "Pratique": return "bg-purple-500/10 text-purple-500 border-purple-500/20";
      case "Avancé": return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      default: return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/80">
      {/* Hero Section */}
      <section className="container py-20 md:py-32">
        <div className="flex flex-col items-center text-center space-y-8">
          <Badge variant="outline" className="px-4 py-2">
            <Zap className="h-4 w-4 mr-2" />
            Plateforme d'apprentissage MCP
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl">
            Maîtrisez le{" "}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Model Context Protocol
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl">
            Apprenez à créer des serveurs MCP de A à Z avec des exemples pratiques 
            en Python et .NET Core 8/9. Une formation progressive accessible à tous.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              onClick={() => setLocation("/module/1")}
              className="gap-2"
            >
              Commencer l'apprentissage
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => setLocation("/examples")}
            >
              Voir les exemples
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-16 border-t">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-2">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                  {feature.icon}
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Modules Section */}
      <section className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Parcours d'apprentissage</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            10 modules progressifs pour devenir expert en Model Context Protocol
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {modules.map((module) => (
            <Card 
              key={module.id}
              className="hover:border-primary/50 transition-all cursor-pointer group"
              onClick={() => setLocation(`/module/${module.id}`)}
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {module.id}
                  </div>
                  <Badge variant="outline" className={getLevelColor(module.level)}>
                    {module.level}
                  </Badge>
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">
                  {module.title}
                </CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <Database className="h-4 w-4" />
                  {module.duration}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-16 border-t">
        <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-2">
          <CardContent className="p-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1 space-y-4">
                <h3 className="text-2xl font-bold">Prêt à commencer ?</h3>
                <p className="text-muted-foreground">
                  Rejoignez des milliers de développeurs qui maîtrisent déjà le MCP
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <span className="text-sm">100% gratuit</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <span className="text-sm">Code téléchargeable</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <span className="text-sm">Certificat inclus</span>
                  </div>
                </div>
              </div>
              <Button 
                size="lg"
                onClick={() => setLocation("/module/1")}
                className="gap-2"
              >
                <Rocket className="h-5 w-5" />
                Démarrer maintenant
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

