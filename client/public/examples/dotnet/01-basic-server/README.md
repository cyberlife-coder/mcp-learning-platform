# Exemple 01 : Serveur MCP Basique (.NET Core 8)

## Description

Ce serveur MCP minimal en C# démontre les concepts fondamentaux :
- Initialisation d'un serveur avec le SDK MCP C#
- Déclaration de tools avec attributs
- Utilisation du transport STDIO
- Logging vers stderr

## Prérequis

- .NET SDK 8.0 ou supérieur
- Visual Studio Code (optionnel)

## Installation

```bash
# Créer le projet (si pas déjà fait)
dotnet new console -n BasicServer

# Ajouter les packages NuGet
dotnet add package ModelContextProtocol --prerelease
dotnet add package Microsoft.Extensions.Hosting

# Restaurer les dépendances
dotnet restore
```

## Utilisation

### Lancer le serveur

```bash
dotnet run
```

### Configuration pour VS Code

Créer ou modifier `.vscode/mcp.json` :

```json
{
    "inputs": [],
    "servers": {
        "basic-server-dotnet": {
            "type": "stdio",
            "command": "dotnet",
            "args": [
                "run",
                "--project",
                "/chemin/vers/01-basic-server/BasicServer.csproj"
            ]
        }
    }
}
```

## Tools disponibles

### 1. Echo
Répète le message envoyé.

**Paramètres** :
- `message` (string) : Le message à répéter

**Exemple** :
```
Input: "Hello MCP!"
Output: "Echo: Hello MCP!"
```

### 2. ReverseEcho
Inverse le message.

**Paramètres** :
- `message` (string) : Le message à inverser

**Exemple** :
```
Input: "Hello"
Output: "olleH"
```

### 3. Uppercase
Convertit en majuscules.

**Paramètres** :
- `text` (string) : Le texte à convertir

**Exemple** :
```
Input: "hello world"
Output: "HELLO WORLD"
```

### 4. Lowercase
Convertit en minuscules.

**Paramètres** :
- `text` (string) : Le texte à convertir

**Exemple** :
```
Input: "HELLO WORLD"
Output: "hello world"
```

### 5. CountWords
Compte les mots.

**Paramètres** :
- `text` (string) : Le texte à analyser

**Exemple** :
```
Input: "Hello beautiful world"
Output: 3
```

## Points clés

1. **Attributs** : `[McpServerToolType]` pour la classe, `[McpServerTool]` pour les méthodes
2. **Description** : Attribut `[Description]` pour documenter les tools
3. **WithToolsFromAssembly()** : Scanne automatiquement l'assembly pour les tools
4. **Logging stderr** : Obligatoire pour STDIO transport (ne pas utiliser Console.WriteLine)
5. **Injection de dépendances** : Support natif via Microsoft.Extensions.DependencyInjection

## Architecture

```
Program.cs
├── Configuration Host
├── Configuration Logging (stderr)
├── Configuration MCP Server
│   ├── AddMcpServer()
│   ├── WithStdioServerTransport()
│   └── WithToolsFromAssembly()
└── Classe BasicTools
    ├── Echo()
    ├── ReverseEcho()
    ├── Uppercase()
    ├── Lowercase()
    └── CountWords()
```

## Exercices

1. Ajouter un tool `Capitalize` qui met en majuscule la première lettre de chaque mot
2. Créer un tool `IsPalindrome` qui vérifie si un texte est un palindrome
3. Implémenter un tool `RemoveSpaces` qui supprime tous les espaces d'un texte

