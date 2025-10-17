/*
 * MCP Server Basique - Exemple 01 (.NET)
 * Serveur MCP minimal avec tools Echo simples
 */

using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using ModelContextProtocol.Server;
using System.ComponentModel;

var builder = Host.CreateApplicationBuilder(args);

// Configurer le logging vers stderr (obligatoire pour STDIO)
builder.Logging.AddConsole(consoleLogOptions =>
{
    consoleLogOptions.LogToStandardErrorThreshold = LogLevel.Trace;
});

// Configurer le serveur MCP
builder.Services
    .AddMcpServer()
    .WithStdioServerTransport()
    .WithToolsFromAssembly();

await builder.Build().RunAsync();


/// <summary>
/// Classe contenant les tools basiques
/// </summary>
[McpServerToolType]
public static class BasicTools
{
    /// <summary>
    /// Répète le message envoyé par le client
    /// </summary>
    /// <param name="message">Le message à répéter</param>
    /// <returns>Le message préfixé par "Echo: "</returns>
    [McpServerTool, Description("Répète le message envoyé par le client.")]
    public static string Echo(string message)
    {
        return $"Echo: {message}";
    }

    /// <summary>
    /// Répète le message en inversé
    /// </summary>
    /// <param name="message">Le message à inverser</param>
    /// <returns>Le message inversé</returns>
    [McpServerTool, Description("Répète le message en inversé.")]
    public static string ReverseEcho(string message)
    {
        return new string(message.Reverse().ToArray());
    }

    /// <summary>
    /// Convertit le texte en majuscules
    /// </summary>
    /// <param name="text">Le texte à convertir</param>
    /// <returns>Le texte en majuscules</returns>
    [McpServerTool, Description("Convertit le texte en majuscules.")]
    public static string Uppercase(string text)
    {
        return text.ToUpper();
    }

    /// <summary>
    /// Convertit le texte en minuscules
    /// </summary>
    /// <param name="text">Le texte à convertir</param>
    /// <returns>Le texte en minuscules</returns>
    [McpServerTool, Description("Convertit le texte en minuscules.")]
    public static string Lowercase(string text)
    {
        return text.ToLower();
    }

    /// <summary>
    /// Compte le nombre de mots dans un texte
    /// </summary>
    /// <param name="text">Le texte à analyser</param>
    /// <returns>Le nombre de mots</returns>
    [McpServerTool, Description("Compte le nombre de mots dans un texte.")]
    public static int CountWords(string text)
    {
        if (string.IsNullOrWhiteSpace(text))
            return 0;

        return text.Split(new[] { ' ', '\t', '\n', '\r' }, 
            StringSplitOptions.RemoveEmptyEntries).Length;
    }
}

