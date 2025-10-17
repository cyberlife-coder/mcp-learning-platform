# Spécifications Fonctionnelles - Plateforme d'apprentissage MCP

## 1. Vue d'ensemble

### 1.1 Objectif du projet

Créer une plateforme web complète et progressive permettant d'apprendre le Model Context Protocol (MCP) de A à Z, avec des exemples pratiques en Python et .NET Core 8/9, accessible à tous les niveaux.

### 1.2 Public cible

- Développeurs débutants souhaitant découvrir le MCP
- Développeurs intermédiaires voulant approfondir leurs connaissances
- Développeurs avancés cherchant des exemples pratiques
- Architectes logiciels s'intéressant aux protocoles d'IA

### 1.3 Objectifs pédagogiques

- Comprendre les concepts fondamentaux du MCP
- Maîtriser l'architecture client-serveur du MCP
- Savoir créer des serveurs MCP en Python et .NET
- Implémenter les trois primitives (Tools, Resources, Prompts)
- Réaliser un projet complet fonctionnel

## 2. Fonctionnalités principales

### 2.1 Page d'accueil

**Description** : Point d'entrée de la plateforme présentant l'offre pédagogique

**Éléments** :
- Hero section avec titre accrocheur et CTA
- Présentation des 4 piliers (apprentissage progressif, exemples pratiques, exercices interactifs, projets réels)
- Grille des 10 modules avec badges de niveau
- Section CTA finale avec avantages (gratuit, code téléchargeable, certificat)

**Actions utilisateur** :
- Cliquer sur "Commencer l'apprentissage" → Redirection vers Module 1
- Cliquer sur "Voir les exemples" → Redirection vers page Exemples
- Cliquer sur un module → Redirection vers le module correspondant

### 2.2 Pages de modules (10 modules)

**Description** : Pages de contenu pédagogique structuré

**Éléments** :
- En-tête avec numéro, titre, niveau et durée
- Barre de progression
- Section "Objectifs d'apprentissage" avec liste à puces
- Sections de contenu avec titre et texte formaté
- Navigation précédent/suivant

**Actions utilisateur** :
- Lire le contenu du module
- Naviguer vers le module précédent
- Naviguer vers le module suivant
- Retourner à l'accueil

**Données** :
- Contenu chargé depuis `/modules/modules-data.json`
- Structure JSON avec id, title, level, duration, description, objectives, content

### 2.3 Page d'exemples de code

**Description** : Catalogue des exemples de code Python et .NET

**Éléments** :
- Onglets Python / .NET
- Grille de cartes d'exemples avec :
  - Titre et description
  - Badge de niveau
  - Durée estimée
  - Tags de concepts
  - Bouton de téléchargement
- Vue détaillée d'un exemple sélectionné

**Actions utilisateur** :
- Basculer entre Python et .NET
- Cliquer sur un exemple pour voir les détails
- Télécharger le code source d'un exemple
- Voir les fichiers inclus, concepts et tools

**Données** :
- Exemples chargés depuis `/examples/index.json`
- Fichiers de code dans `/examples/python/` et `/examples/dotnet/`

### 2.4 Page de ressources

**Description** : Liens vers documentation externe et aide-mémoires

**Éléments** :
- Section "Documentation externe" avec cartes cliquables
- Section "Aide-mémoires" avec boutons de téléchargement

**Actions utilisateur** :
- Consulter la documentation officielle (lien externe)
- Télécharger les cheat sheets

## 3. Parcours utilisateur

### 3.1 Parcours débutant complet

1. Arrivée sur la page d'accueil
2. Clic sur "Commencer l'apprentissage"
3. Lecture du Module 1 (Introduction au MCP)
4. Clic sur "Module suivant"
5. Progression à travers les modules 2 à 5 (théorie)
6. Module 6 : Pratique Python avec exemples
7. Module 7 : Pratique .NET avec exemples
8. Modules 8-9 : Resources et Prompts
9. Module 10 : Projet complet
10. Consultation des exemples pour approfondir
11. Téléchargement du code pour expérimentation locale

### 3.2 Parcours développeur expérimenté

1. Arrivée sur la page d'accueil
2. Clic sur "Voir les exemples"
3. Exploration des exemples Python et .NET
4. Téléchargement des exemples pertinents
5. Consultation ponctuelle des modules pour clarifications
6. Accès aux ressources externes pour documentation complète

## 4. Contenu pédagogique détaillé

### 4.1 Module 1 : Introduction au MCP

**Objectifs** :
- Comprendre ce qu'est le MCP et son rôle
- Identifier les problèmes que MCP résout
- Visualiser l'architecture globale
- Connaître les cas d'usage principaux

**Sections** :
1. Qu'est-ce que le MCP ?
2. Cas d'usage concrets
3. Pourquoi MCP est important
4. Architecture simplifiée

### 4.2 Module 2 : Architecture et concepts fondamentaux

**Objectifs** :
- Comprendre les trois participants (Host, Client, Server)
- Distinguer les deux couches (Data, Transport)
- Identifier les primitives principales
- Visualiser le flux de communication

**Sections** :
1. Les trois participants
2. Architecture en couches
3. Les primitives serveur
4. Les primitives client

### 4.3 Modules 3 à 10

Les modules suivants couvrent progressivement :
- Module 3 : Protocole JSON-RPC 2.0
- Module 4 : Transport Layer (STDIO et HTTP)
- Module 5 : Primitive Tools - Théorie
- Module 6 : Tools - Pratique Python
- Module 7 : Tools - Pratique .NET
- Module 8 : Primitive Resources
- Module 9 : Primitive Prompts
- Module 10 : Projet complet

## 5. Exemples de code

### 5.1 Exemples Python

#### 01-basic-server
- **Niveau** : Débutant
- **Durée** : 15 min
- **Concepts** : FastMCP, décorateur @mcp.tool(), transport STDIO
- **Tools** : echo, reverse_echo, uppercase

#### 02-weather-server
- **Niveau** : Intermédiaire
- **Durée** : 30 min
- **Concepts** : Appels API asynchrones, gestion d'erreurs, httpx
- **Tools** : get_alerts, get_forecast

#### 03-calculator-server
- **Niveau** : Intermédiaire
- **Durée** : 20 min
- **Concepts** : Validation des paramètres, opérations mathématiques
- **Tools** : add, subtract, multiply, divide, power, square_root

#### 04-task-manager
- **Niveau** : Avancé
- **Durée** : 60 min
- **Concepts** : Architecture complète, Tools, Resources, Prompts
- **Tools** : create_task, list_tasks, update_task, delete_task
- **Resources** : task_list, task_schema
- **Prompts** : task_summary, task_report

### 5.2 Exemples .NET Core

#### 01-basic-server
- **Niveau** : Débutant
- **Durée** : 15 min
- **Concepts** : MCP C# SDK, attributs, transport STDIO, logging stderr
- **Tools** : Echo, ReverseEcho, Uppercase, Lowercase, CountWords

#### 02-monkey-server
- **Niveau** : Intermédiaire
- **Durée** : 30 min
- **Concepts** : HttpClient, injection de dépendances, JSON serialization
- **Tools** : GetAllMonkeys, GetMonkeyByName, SearchMonkeysByLocation, CountMonkeys

#### 03-database-server
- **Niveau** : Intermédiaire
- **Durée** : 40 min
- **Concepts** : Entity Framework Core, SQLite, migrations, CRUD
- **Tools** : CreateRecord, ReadRecord, UpdateRecord, DeleteRecord, ListRecords

#### 04-task-manager
- **Niveau** : Avancé
- **Durée** : 60 min
- **Concepts** : Architecture complète, design patterns
- **Tools** : CreateTask, ListTasks, UpdateTask, DeleteTask
- **Resources** : TaskList, TaskSchema
- **Prompts** : TaskSummary, TaskReport

## 6. Exigences non fonctionnelles

### 6.1 Performance

- Temps de chargement initial < 3 secondes
- Navigation entre pages instantanée (SPA)
- Chargement des exemples de code < 1 seconde

### 6.2 Accessibilité

- Responsive design (mobile, tablette, desktop)
- Contraste suffisant pour lisibilité
- Navigation au clavier possible
- Textes alternatifs pour les icônes

### 6.3 Compatibilité

- Navigateurs modernes (Chrome, Firefox, Safari, Edge)
- Support mobile iOS et Android
- Pas de dépendance backend (site statique)

### 6.4 Maintenabilité

- Code modulaire et réutilisable
- Composants React bien structurés
- Données externalisées en JSON
- Documentation complète

## 7. Évolutions futures possibles

### 7.1 Court terme

- Quiz interactifs à la fin de chaque module
- Système de progression sauvegardé (localStorage)
- Mode clair/sombre configurable
- Recherche globale dans le contenu

### 7.2 Moyen terme

- Éditeur de code intégré pour tester les exemples
- Sandbox d'exécution Python/C# dans le navigateur
- Forum de discussion par module
- Certificat de complétion téléchargeable

### 7.3 Long terme

- Authentification utilisateur
- Suivi de progression multi-appareils
- Exercices pratiques notés automatiquement
- Projets guidés étape par étape
- Communauté d'entraide

