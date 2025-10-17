import { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

interface MermaidDiagramProps {
  chart: string;
}

// Initialiser Mermaid une seule fois
mermaid.initialize({
  startOnLoad: false,
  theme: "dark",
  themeVariables: {
    primaryColor: "#4a9eff",
    primaryTextColor: "#fff",
    primaryBorderColor: "#4a9eff",
    lineColor: "#6b7280",
    secondaryColor: "#10b981",
    tertiaryColor: "#8b5cf6",
    background: "#1f2937",
    mainBkg: "#1f2937",
    secondBkg: "#374151",
    textColor: "#e5e7eb",
    fontSize: "14px",
  },
  fontFamily: "ui-sans-serif, system-ui, sans-serif",
});

export default function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>("");

  useEffect(() => {
    const renderDiagram = async () => {
      if (!chart) return;
      
      try {
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
        const { svg: renderedSvg } = await mermaid.render(id, chart);
        setSvg(renderedSvg);
      } catch (error) {
        console.error("Erreur de rendu Mermaid:", error);
      }
    };

    renderDiagram();
  }, [chart]);

  if (!svg) {
    return (
      <div className="my-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
        <div className="text-center text-gray-400">Chargement du diagramme...</div>
      </div>
    );
  }

  return (
    <div className="my-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700 overflow-x-auto">
      <div 
        ref={containerRef} 
        className="flex justify-center"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </div>
  );
}

