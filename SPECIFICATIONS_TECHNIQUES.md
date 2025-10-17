# Spécifications Techniques - Plateforme d'apprentissage MCP

## 1. Architecture technique

### 1.1 Type d'application

Application web monopage (SPA - Single Page Application) statique sans backend, déployable sur n'importe quel hébergeur de fichiers statiques (Netlify, Vercel, GitHub Pages, etc.).

### 1.2 Stack technologique

**Frontend** :
- React 19 (framework UI)
- TypeScript (typage statique)
- Vite (build tool et dev server)
- Wouter (routing côté client)

**Styling** :
- Tailwind CSS 4 (framework CSS utility-first)
- shadcn/ui (bibliothèque de composants)
- CSS Variables pour le theming

**Outils de développement** :
- pnpm (gestionnaire de paquets)
- ESLint (linting)
- TypeScript Compiler (vérification de types)

## 2. Structure du projet

```
mcp-learning-platform/
├── client/                          # Application frontend
│   ├── public/                      # Fichiers statiques servis directement
│   │   ├── examples/                # Exemples de code
│   │   │   ├── python/              # Exemples Python
│   │   │   │   ├── 01-basic-server/
│   │   │   │   │   ├── server.py
│   │   │   │   │   └── README.md
│   │   │   │   ├── 02-weather-server/
│   │   │   │   ├── 03-calculator-server/
│   │   │   │   └── 04-task-manager/
│   │   │   ├── dotnet/              # Exemples .NET
│   │   │   │   ├── 01-basic-server/
│   │   │   │   │   ├── Program.cs
│   │   │   │   │   ├── BasicServer.csproj
│   │   │   │   │   └── README.md
│   │   │   │   ├── 02-monkey-server/
│   │   │   │   ├── 03-database-server/
│   │   │   │   └── 04-task-manager/
│   │   │   └── index.json           # Index des exemples
│   │   ├── modules/                 # Contenu pédagogique
│   │   │   └── modules-data.json    # Données des modules
│   │   └── examples-mcp.zip         # Archive téléchargeable
│   ├── src/
│   │   ├── components/              # Composants React
│   │   │   ├── ui/                  # Composants shadcn/ui
│   │   │   │   ├── button.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── badge.tsx
│   │   │   │   ├── tabs.tsx
│   │   │   │   ├── progress.tsx
│   │   │   │   ├── scroll-area.tsx
│   │   │   │   └── ...
│   │   │   ├── CodeBlock.tsx        # Affichage de code
│   │   │   ├── ModuleSidebar.tsx    # Navigation modules
│   │   │   └── ErrorBoundary.tsx    # Gestion d'erreurs
│   │   ├── pages/                   # Pages de l'application
│   │   │   ├── Home.tsx             # Page d'accueil
│   │   │   ├── Module.tsx           # Page de module
│   │   │   ├── Examples.tsx         # Page d'exemples
│   │   │   ├── Resources.tsx        # Page de ressources
│   │   │   └── NotFound.tsx         # Page 404
│   │   ├── contexts/                # Contextes React
│   │   │   └── ThemeContext.tsx     # Gestion du thème
│   │   ├── hooks/                   # Hooks personnalisés
│   │   ├── lib/                     # Utilitaires
│   │   │   └── utils.ts             # Fonctions helper
│   │   ├── App.tsx                  # Routes et layout principal
│   │   ├── main.tsx                 # Point d'entrée React
│   │   └── index.css                # Styles globaux et variables CSS
│   ├── index.html                   # Template HTML
│   ├── package.json                 # Dépendances npm
│   ├── tsconfig.json                # Configuration TypeScript
│   ├── vite.config.ts               # Configuration Vite
│   └── tailwind.config.ts           # Configuration Tailwind
├── README.md                        # Documentation utilisateur
├── SPECIFICATIONS_FONCTIONNELLES.md # Ce document
└── SPECIFICATIONS_TECHNIQUES.md     # Spécifications techniques
```

## 3. Composants React

### 3.1 Pages

#### Home.tsx
**Responsabilité** : Page d'accueil de la plateforme

**Props** : Aucune

**État** :
- Aucun état local (composant stateless)

**Hooks utilisés** :
- `useLocation` (wouter) : Navigation programmatique

**Fonctionnalités** :
- Affichage du hero avec titre et CTA
- Grille des 4 fonctionnalités principales
- Liste des 10 modules avec navigation
- Section CTA finale

#### Module.tsx
**Responsabilité** : Affichage du contenu d'un module pédagogique

**Props** : Aucune (paramètre d'URL via routing)

**État** :
- `moduleData: ModuleData | null` : Données du module chargé
- `progress: number` : Progression dans le module (0-100)

**Hooks utilisés** :
- `useRoute` (wouter) : Récupération du paramètre `id` de l'URL
- `useLocation` (wouter) : Navigation programmatique
- `useEffect` : Chargement des données depuis JSON

**Fonctionnalités** :
- Chargement dynamique du contenu depuis `/modules/modules-data.json`
- Affichage des objectifs d'apprentissage
- Affichage des sections de contenu
- Navigation précédent/suivant
- Mise à jour de la progression

#### Examples.tsx
**Responsabilité** : Catalogue des exemples de code

**Props** : Aucune

**État** :
- `examples: { python: Example[]; dotnet: Example[] }` : Liste des exemples
- `selectedLang: "python" | "dotnet"` : Langage sélectionné
- `selectedExample: Example | null` : Exemple sélectionné pour vue détaillée

**Hooks utilisés** :
- `useLocation` (wouter) : Navigation
- `useRoute` (wouter) : Paramètres d'URL
- `useEffect` : Chargement des exemples depuis JSON

**Fonctionnalités** :
- Onglets Python / .NET
- Grille de cartes d'exemples
- Vue détaillée d'un exemple
- Téléchargement de code

#### Resources.tsx
**Responsabilité** : Liens vers ressources externes

**Props** : Aucune

**État** : Aucun (composant stateless)

**Fonctionnalités** :
- Liste de liens vers documentation officielle
- Liste d'aide-mémoires téléchargeables

### 3.2 Composants réutilisables

#### CodeBlock.tsx
**Responsabilité** : Affichage de code avec coloration syntaxique

**Props** :
- `code: string` : Code à afficher
- `language: "python" | "csharp" | "json" | "bash"` : Langage
- `filename?: string` : Nom du fichier (optionnel)
- `showLineNumbers?: boolean` : Afficher les numéros de ligne (défaut: true)

**État** :
- `copied: boolean` : État de copie dans le presse-papier

**Fonctionnalités** :
- Affichage du code avec numéros de ligne
- Bouton de copie dans le presse-papier
- Header avec langage et nom de fichier

#### ModuleSidebar.tsx
**Responsabilité** : Navigation latérale pour les modules

**Props** :
- `currentModuleId: number` : ID du module actuel
- `completedModules?: number[]` : Liste des modules complétés

**Fonctionnalités** :
- Liste des 10 modules avec état (complété/en cours)
- Navigation vers n'importe quel module
- Barre de progression globale
- Retour à l'accueil

## 4. Gestion des données

### 4.1 Format JSON des modules

**Fichier** : `/client/public/modules/modules-data.json`

**Structure** :
```json
{
  "modules": [
    {
      "id": 1,
      "title": "Introduction au MCP",
      "level": "Débutant",
      "duration": "15 min",
      "description": "...",
      "objectives": ["...", "..."],
      "content": [
        {
          "title": "Section 1",
          "text": "Contenu..."
        }
      ],
      "quiz": [
        {
          "question": "...",
          "options": ["...", "..."],
          "correct": 0
        }
      ]
    }
  ]
}
```

### 4.2 Format JSON des exemples

**Fichier** : `/client/public/examples/index.json`

**Structure** :
```json
{
  "python": [
    {
      "id": "python-01",
      "title": "Serveur Basique",
      "description": "...",
      "level": "débutant",
      "duration": "15 min",
      "path": "/examples/python/01-basic-server",
      "files": ["server.py", "README.md"],
      "concepts": ["FastMCP", "..."],
      "tools": ["echo", "reverse_echo"]
    }
  ],
  "dotnet": [...]
}
```

## 5. Routing

### 5.1 Routes définies

| Route | Composant | Description |
|-------|-----------|-------------|
| `/` | Home | Page d'accueil |
| `/module/:id` | Module | Page de module (id: 1-10) |
| `/examples` | Examples | Liste des exemples |
| `/examples/:lang/:id` | Examples | Exemple spécifique |
| `/resources` | Resources | Ressources externes |
| `/404` | NotFound | Page non trouvée |

### 5.2 Navigation

La navigation utilise Wouter, un router léger pour React :
- `useLocation()` : Hook pour navigation programmatique
- `useRoute()` : Hook pour récupérer les paramètres d'URL
- `<Link>` : Composant pour liens internes

## 6. Styling et theming

### 6.1 Tailwind CSS

Configuration personnalisée dans `tailwind.config.ts` :
- Palette de couleurs étendue
- Breakpoints responsive
- Animations personnalisées
- Plugins : typography, forms, aspect-ratio

### 6.2 Variables CSS

Définies dans `client/src/index.css` :
```css
:root {
  --background: ...;
  --foreground: ...;
  --primary: ...;
  --secondary: ...;
  --accent: ...;
  --muted: ...;
  --border: ...;
  --radius: ...;
}

.dark {
  --background: ...;
  --foreground: ...;
  /* ... */
}
```

### 6.3 Thème sombre

Le thème sombre est activé par défaut et configurable via `ThemeContext` :
- Mode par défaut : `dark`
- Switchable : `true` (permet à l'utilisateur de basculer)
- Persistance : localStorage

## 7. Build et déploiement

### 7.1 Commandes disponibles

```bash
# Développement
pnpm dev              # Démarrer le serveur de développement

# Build
pnpm build            # Créer le build de production
pnpm preview          # Prévisualiser le build

# Qualité de code
pnpm lint             # Vérifier le code avec ESLint
pnpm typecheck        # Vérifier les types TypeScript
```

### 7.2 Build de production

Le build de production génère :
- Fichiers HTML, CSS, JS minifiés
- Assets optimisés (images, fonts)
- Source maps pour debugging
- Dossier de sortie : `client/dist/`

### 7.3 Déploiement

L'application peut être déployée sur :
- **Netlify** : Drag & drop du dossier `dist/`
- **Vercel** : Import du repository Git
- **GitHub Pages** : Push du dossier `dist/` sur branche `gh-pages`
- **Tout hébergeur statique** : Upload du dossier `dist/`

Configuration recommandée :
- Build command : `pnpm build`
- Publish directory : `client/dist`
- Node version : 22.13.0

## 8. Performance

### 8.1 Optimisations

- **Code splitting** : Chargement lazy des pages
- **Tree shaking** : Élimination du code mort
- **Minification** : HTML, CSS, JS compressés
- **Compression** : Gzip/Brotli activé
- **Caching** : Headers de cache pour assets statiques

### 8.2 Métriques cibles

- First Contentful Paint (FCP) : < 1.5s
- Largest Contentful Paint (LCP) : < 2.5s
- Time to Interactive (TTI) : < 3s
- Cumulative Layout Shift (CLS) : < 0.1

## 9. Sécurité

### 9.1 Mesures de sécurité

- Pas de backend, donc pas de vulnérabilités serveur
- Pas de données utilisateur stockées
- Pas d'authentification requise
- Liens externes avec `rel="noopener noreferrer"`
- Content Security Policy (CSP) recommandée

### 9.2 Headers de sécurité recommandés

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

## 10. Compatibilité navigateurs

### 10.1 Navigateurs supportés

- Chrome/Edge : versions récentes (2 dernières années)
- Firefox : versions récentes (2 dernières années)
- Safari : versions récentes (2 dernières années)
- Mobile Safari (iOS) : versions récentes
- Chrome Mobile (Android) : versions récentes

### 10.2 Polyfills

Aucun polyfill nécessaire grâce à Vite qui gère automatiquement la compatibilité pour les navigateurs modernes.

## 11. Tests

### 11.1 Tests recommandés (non implémentés)

- Tests unitaires avec Vitest
- Tests de composants avec React Testing Library
- Tests E2E avec Playwright
- Tests d'accessibilité avec axe-core

### 11.2 Validation manuelle

- Navigation entre toutes les pages
- Chargement des données JSON
- Responsive design sur mobile/tablette/desktop
- Thème clair/sombre
- Téléchargement des exemples

## 12. Maintenance et évolution

### 12.1 Ajout de nouveaux modules

1. Éditer `/client/public/modules/modules-data.json`
2. Ajouter un objet module avec la structure appropriée
3. Mettre à jour la liste des modules dans `Home.tsx`
4. Rebuild et redéployer

### 12.2 Ajout de nouveaux exemples

1. Créer le dossier dans `/client/public/examples/python/` ou `/dotnet/`
2. Ajouter les fichiers de code et README
3. Mettre à jour `/client/public/examples/index.json`
4. Rebuild et redéployer

### 12.3 Mise à jour des dépendances

```bash
# Vérifier les mises à jour
pnpm outdated

# Mettre à jour toutes les dépendances
pnpm update

# Mettre à jour une dépendance spécifique
pnpm update <package-name>
```

