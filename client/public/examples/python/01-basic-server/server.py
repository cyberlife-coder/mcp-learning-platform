"""
MCP Server Basique - Exemple 01
Serveur MCP minimal avec un tool Echo simple
"""

from mcp.server.fastmcp import FastMCP

# Initialiser le serveur FastMCP
mcp = FastMCP("basic-server")


@mcp.tool()
def echo(message: str) -> str:
    """Répète le message envoyé par le client.
    
    Args:
        message: Le message à répéter
        
    Returns:
        Le message préfixé par "Echo: "
    """
    return f"Echo: {message}"


@mcp.tool()
def reverse_echo(message: str) -> str:
    """Répète le message en inversé.
    
    Args:
        message: Le message à inverser
        
    Returns:
        Le message inversé
    """
    return message[::-1]


@mcp.tool()
def uppercase(text: str) -> str:
    """Convertit le texte en majuscules.
    
    Args:
        text: Le texte à convertir
        
    Returns:
        Le texte en majuscules
    """
    return text.upper()


def main():
    """Point d'entrée principal du serveur."""
    # Lancer le serveur avec transport STDIO
    mcp.run(transport='stdio')


if __name__ == "__main__":
    main()

