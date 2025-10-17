import { useEffect, useState } from "react";
import { useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";
import MermaidDiagram from "@/components/MermaidDiagram";
import { Progress } from "@/components/ui/progress";

interface ModuleData {
  id: number;
  title: string;
  level: string;
  duration: string;
  description: string;
  objectives: string[];
  content: {
    title: string;
    text: string;
  }[];
}

export default function Module() {
  const [, params] = useRoute("/module/:id");
  const [, setLocation] = useLocation();
  const [moduleData, setModuleData] = useState<ModuleData | null>(null);
  const [progress, setProgress] = useState(0);

  const moduleId = params?.id ? parseInt(params.id) : 1;

  useEffect(() => {
    // Charger les données du module depuis JSON
    fetch('/modules/modules-data.json')
      .then(res => res.json())
      .then(data => {
        const module = data.modules.find((m: ModuleData) => m.id === moduleId);
        if (module) {
          setModuleData(module);
          setProgress(0);
        }
      })
      .catch(err => {
        console.error('Erreur chargement module:', err);
        // Fallback sur données statiques
        const data: ModuleData = {
          id: moduleId,
          title: getModuleTitle(moduleId),
          level: getModuleLevel(moduleId),
          duration: getModuleDuration(moduleId),
          description: getModuleDescription(moduleId),
          objectives: getModuleObjectives(moduleId),
          content: getModuleContent(moduleId)
        };
        setModuleData(data);
        setProgress(0);
      });
  }, [moduleId]);

  const handlePrevious = () => {
    if (moduleId > 1) {
      setLocation(`/module/${moduleId - 1}`);
    }
  };

  const handleNext = () => {
    if (moduleId < 10) {
      setLocation(`/module/${moduleId + 1}`);
    }
  };

  const handleComplete = () => {
    setProgress(100);
    setTimeout(() => {
      if (moduleId < 10) {
        setLocation(`/module/${moduleId + 1}`);
      } else {
        setLocation("/");
      }
    }, 1000);
  };

  if (!moduleData) {
    return <div className="min-h-screen flex items-center justify-center">Chargement...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/")}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour
            </Button>
            <div className="flex items-center gap-4">
              <Badge variant="outline">{moduleData.level}</Badge>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {moduleData.duration}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container py-8 max-w-4xl">
        {/* Module Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
              {moduleData.id}
            </div>
            <div>
              <h1 className="text-3xl font-bold">{moduleData.title}</h1>
              <p className="text-muted-foreground">{moduleData.description}</p>
            </div>
          </div>
          
          <Progress value={progress} className="h-2" />
        </div>

        {/* Objectives */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Objectifs d'apprentissage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {moduleData.objectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Module Content */}
        <div className="space-y-6 mb-8">
          {moduleData.content.map((section, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{section.title}</CardTitle>
              </CardHeader>
              <CardContent>
                {section.text.includes('```mermaid') ? (
                  <>
                    {section.text.split('```mermaid').map((part, i) => {
                      if (i === 0) {
                        return part && <p key={i} className="text-muted-foreground whitespace-pre-line mb-4">{part}</p>;
                      }
                      const [diagram, ...rest] = part.split('```');
                      return (
                        <div key={i}>
                          <MermaidDiagram chart={diagram.trim()} />
                          {rest.length > 0 && rest.join('```').trim() && (
                            <p className="text-muted-foreground whitespace-pre-line mt-4">{rest.join('```')}</p>
                          )}
                        </div>
                      );
                    })}
                  </>
                ) : (
                  <p className="text-muted-foreground whitespace-pre-line">{section.text}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-8 border-t">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={moduleId === 1}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Module précédent
          </Button>
          
          {moduleId < 10 ? (
            <Button onClick={handleComplete} className="gap-2">
              Module suivant
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleComplete} className="gap-2">
              Terminer le cours
              <CheckCircle2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// Helper functions
function getModuleTitle(id: number): string {
  const titles: Record<number, string> = {
    1: "Introduction au MCP",
    2: "Architecture et concepts fondamentaux",
    3: "Le protocole JSON-RPC 2.0",
    4: "Transport Layer - STDIO et HTTP",
    5: "Primitive Tools - Théorie",
    6: "Primitive Tools - Pratique Python",
    7: "Primitive Tools - Pratique .NET",
    8: "Primitive Resources",
    9: "Primitive Prompts",
    10: "Projet complet - Serveur MCP full-stack"
  };
  return titles[id] || "Module inconnu";
}

function getModuleLevel(id: number): string {
  if (id <= 2) return "Débutant";
  if (id <= 5) return "Intermédiaire";
  if (id <= 7) return "Pratique";
  return "Avancé";
}

function getModuleDuration(id: number): string {
  const durations: Record<number, string> = {
    1: "15 min", 2: "20 min", 3: "25 min", 4: "20 min", 5: "25 min",
    6: "45 min", 7: "45 min", 8: "40 min", 9: "40 min", 10: "90 min"
  };
  return durations[id] || "30 min";
}

function getModuleDescription(id: number): string {
  const descriptions: Record<number, string> = {
    1: "Découvrez les bases du Model Context Protocol et son rôle dans l'écosystème IA",
    2: "Comprenez l'architecture client-serveur et les composants principaux du MCP",
    3: "Maîtrisez le protocole de communication JSON-RPC 2.0 utilisé par MCP",
    4: "Apprenez les mécanismes de transport STDIO et HTTP",
    5: "Explorez en profondeur la primitive Tools et son fonctionnement",
    6: "Créez vos premiers serveurs MCP en Python avec FastMCP",
    7: "Développez des serveurs MCP professionnels en .NET Core",
    8: "Implémentez des Resources pour exposer des données contextuelles",
    9: "Créez des Prompts réutilisables pour structurer les interactions",
    10: "Construisez un serveur MCP complet avec toutes les primitives"
  };
  return descriptions[id] || "";
}

function getModuleObjectives(id: number): string[] {
  if (id === 1) {
    return [
      "Comprendre ce qu'est le MCP et son rôle",
      "Identifier les problèmes que MCP résout",
      "Visualiser l'architecture globale",
      "Connaître les cas d'usage principaux"
    ];
  }
  return [
    "Objectif 1 du module",
    "Objectif 2 du module",
    "Objectif 3 du module"
  ];
}

function getModuleContent(id: number): { title: string; text: string }[] {
  if (id === 1) {
    return [
      {
        title: "Qu'est-ce que le MCP ?",
        text: "Le Model Context Protocol (MCP) est un standard open-source pour connecter les applications IA aux systèmes externes.\n\nPensez au MCP comme un port USB-C pour les applications IA. Tout comme USB-C fournit une façon standardisée de connecter des appareils électroniques, MCP fournit une façon standardisée de connecter les applications IA aux systèmes externes."
      },
      {
        title: "Les capacités du MCP",
        text: "Les applications IA utilisant MCP peuvent se connecter à :\n\n• Sources de données : fichiers locaux, bases de données\n• Outils : moteurs de recherche, calculatrices\n• Workflows : prompts spécialisés\n\nCela permet aux applications IA d'accéder à des informations clés et d'effectuer des tâches complexes."
      },
      {
        title: "Pourquoi MCP est important",
        text: "Pour les développeurs : Réduit le temps de développement et la complexité\n\nPour les applications IA : Accès à un écosystème de sources de données et d'outils\n\nPour les utilisateurs finaux : Applications IA plus capables qui peuvent accéder à vos données et agir en votre nom"
      }
    ];
  }
  
  return [
    {
      title: "Section 1",
      text: "Contenu du module " + id
    }
  ];
}

