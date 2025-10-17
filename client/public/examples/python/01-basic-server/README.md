# Exemple 01 : Serveur MCP Basique (Python)

## Description

Ce serveur MCP minimal démontre les concepts fondamentaux :
- Initialisation d'un serveur avec FastMCP
- Déclaration de tools simples
- Utilisation du transport STDIO

## Prérequis

- Python 3.10 ou supérieur
- uv (gestionnaire de paquets)

## Installation

```bash
# Installer uv
curl -LsSf https://astral.sh/uv/install.sh | sh

# Créer l'environnement virtuel
uv venv
source .venv/bin/activate  # Linux/macOS
# ou
.venv\Scripts\activate  # Windows

# Installer les dépendances
uv add "mcp[cli]"
```

## Utilisation

### Lancer le serveur

```bash
uv run server.py
```

### Configuration pour VS Code

Créer ou modifier `.vscode/mcp.json` :

```json
{
    "inputs": [],
    "servers": {
        "basic-server": {
            "type": "stdio",
            "command": "uv",
            "args": ["run", "server.py"],
            "cwd": "/chemin/vers/01-basic-server"
        }
    }
}
```

## Tools disponibles

### 1. echo
Répète le message envoyé.

**Paramètres** :
- `message` (string) : Le message à répéter

**Exemple** :
```
Input: "Hello MCP!"
Output: "Echo: Hello MCP!"
```

### 2. reverse_echo
Inverse le message.

**Paramètres** :
- `message` (string) : Le message à inverser

**Exemple** :
```
Input: "Hello"
Output: "olleH"
```

### 3. uppercase
Convertit en majuscules.

**Paramètres** :
- `text` (string) : Le texte à convertir

**Exemple** :
```
Input: "hello world"
Output: "HELLO WORLD"
```

## Points clés

1. **FastMCP** : Classe qui simplifie la création de serveurs MCP
2. **@mcp.tool()** : Décorateur qui expose une fonction comme tool
3. **Docstrings** : Utilisés pour générer automatiquement les descriptions
4. **Type hints** : Définissent automatiquement le schéma d'entrée
5. **Transport STDIO** : Communication via stdin/stdout pour serveurs locaux

## Exercices

1. Ajouter un tool `lowercase` qui convertit en minuscules
2. Créer un tool `count_words` qui compte les mots dans un texte
3. Implémenter un tool `palindrome_check` qui vérifie si un texte est un palindrome

