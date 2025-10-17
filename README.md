# Plateforme d'apprentissage MCP (Model Context Protocol)

## Description

Plateforme web complète et progressive expliquant le Model Context Protocol (MCP) de A à Z avec des exemples pratiques en Python et .NET Core 8/9. Cette plateforme d'apprentissage est conçue pour être accessible à tous, du niveau débutant au niveau avancé.

## Fonctionnalités

### 📚 Contenu pédagogique

- **10 modules progressifs** couvrant tous les aspects du MCP
- Théorie détaillée avec exemples concrets
- Objectifs d'apprentissage clairs pour chaque module
- Progression du niveau débutant au niveau avancé

### 💻 Exemples de code

- **Exemples Python** utilisant FastMCP
- **Exemples .NET Core 8/9** utilisant le SDK MCP C#
- Code complet et téléchargeable
- README détaillé pour chaque exemple

### 🎨 Interface moderne

- Design moderne en mode sombre
- Navigation intuitive
- Responsive (mobile, tablette, desktop)
- Suivi de progression

## Structure des modules

1. **Introduction au MCP** (15 min) - Débutant
2. **Architecture et concepts fondamentaux** (20 min) - Débutant
3. **Protocole JSON-RPC 2.0** (25 min) - Intermédiaire
4. **Transport Layer - STDIO et HTTP** (20 min) - Intermédiaire
5. **Primitive Tools - Théorie** (25 min) - Intermédiaire
6. **Tools - Pratique Python** (45 min) - Pratique
7. **Tools - Pratique .NET** (45 min) - Pratique
8. **Primitive Resources** (40 min) - Intermédiaire
9. **Primitive Prompts** (40 min) - Intermédiaire
10. **Projet complet - Serveur MCP full-stack** (90 min) - Avancé

## Exemples de code inclus

### Python

- **01-basic-server** : Serveur MCP minimal avec tools Echo
- **02-weather-server** : Serveur avec appels API externes (National Weather Service)
- **03-calculator-server** : Serveur avec opérations mathématiques avancées
- **04-task-manager** : Serveur complet avec Tools, Resources et Prompts

### .NET Core

- **01-basic-server** : Serveur MCP minimal en C# avec tools Echo
- **02-monkey-server** : Serveur avec appel API externe et injection de dépendances
- **03-database-server** : Serveur avec Entity Framework Core et SQLite
- **04-task-manager** : Serveur complet avec Tools, Resources et Prompts

## Installation et lancement

### Prérequis

- Node.js 22.13.0 ou supérieur
- pnpm (gestionnaire de paquets)

### Installation

```bash
# Cloner le projet
git clone <repository-url>
cd mcp-learning-platform

# Installer les dépendances
pnpm install
```

### Lancement en développement

```bash
# Démarrer le serveur de développement
pnpm dev
```

Le site sera accessible sur `http://localhost:3000`

### Build de production

```bash
# Créer le build de production
pnpm build

# Prévisualiser le build
pnpm preview
```

## Technologies utilisées

### Frontend

- **React 19** : Framework UI
- **TypeScript** : Typage statique
- **Tailwind CSS 4** : Framework CSS
- **shadcn/ui** : Composants UI
- **Wouter** : Routing côté client
- **Vite** : Build tool et dev server

### Exemples de code

- **Python** : FastMCP SDK
- **.NET Core 8/9** : MCP C# SDK
- **JSON-RPC 2.0** : Protocole de communication

## Structure du projet

```
mcp-learning-platform/
├── client/                      # Application frontend
│   ├── public/                  # Fichiers statiques
│   │   ├── examples/            # Exemples de code
│   │   │   ├── python/          # Exemples Python
│   │   │   ├── dotnet/          # Exemples .NET
│   │   │   └── index.json       # Index des exemples
│   │   ├── modules/             # Contenu des modules
│   │   │   └── modules-data.json
│   │   └── examples-mcp.zip     # Archive des exemples
│   ├── src/
│   │   ├── components/          # Composants réutilisables
│   │   │   ├── ui/              # Composants shadcn/ui
│   │   │   ├── CodeBlock.tsx    # Affichage de code
│   │   │   └── ModuleSidebar.tsx
│   │   ├── pages/               # Pages de l'application
│   │   │   ├── Home.tsx         # Page d'accueil
│   │   │   ├── Module.tsx       # Page de module
│   │   │   ├── Examples.tsx     # Page d'exemples
│   │   │   └── Resources.tsx    # Page de ressources
│   │   ├── contexts/            # Contextes React
│   │   ├── hooks/               # Hooks personnalisés
│   │   ├── lib/                 # Utilitaires
│   │   ├── App.tsx              # Routes et layout
│   │   └── main.tsx             # Point d'entrée
│   └── package.json
├── README.md                    # Ce fichier
└── package.json
```

## Contenu pédagogique

### Module 1 : Introduction au MCP

- Qu'est-ce que le MCP ?
- Cas d'usage concrets
- Pourquoi MCP est important
- Architecture simplifiée

### Module 2 : Architecture et concepts fondamentaux

- Les trois participants (Host, Client, Server)
- Architecture en couches (Data, Transport)
- Les primitives serveur (Tools, Resources, Prompts)
- Les primitives client (Sampling, Elicitation, Logging)

### Modules suivants

Les modules 3 à 10 couvrent progressivement tous les aspects techniques du MCP avec des exemples pratiques en Python et .NET.

## Ressources externes

- [Documentation officielle MCP](https://modelcontextprotocol.io/)
- [Spécification MCP](https://modelcontextprotocol.io/specification/2025-06-18/index)
- [SDK Python](https://github.com/modelcontextprotocol/python-sdk)
- [Guide Microsoft .NET](https://devblogs.microsoft.com/dotnet/build-a-model-context-protocol-mcp-server-in-csharp/)

## Licence

Ce projet est fourni à des fins éducatives.

## Auteur

Créé avec Manus AI - Plateforme d'apprentissage MCP

