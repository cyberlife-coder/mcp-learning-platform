/*
 * MCP Server Monkey - Exemple 02 (.NET)
 * Serveur MCP avec appel API externe et injection de dépendances
 */

using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using ModelContextProtocol.Server;
using System.ComponentModel;
using System.Net.Http.Json;
using System.Text.Json.Serialization;

var builder = Host.CreateApplicationBuilder(args);

// Configurer le logging vers stderr
builder.Logging.AddConsole(consoleLogOptions =>
{
    consoleLogOptions.LogToStandardErrorThreshold = LogLevel.Trace;
});

// Enregistrer les services
builder.Services.AddHttpClient();
builder.Services.AddSingleton<MonkeyService>();

// Configurer le serveur MCP
builder.Services
    .AddMcpServer()
    .WithStdioServerTransport()
    .WithToolsFromAssembly();

await builder.Build().RunAsync();


/// <summary>
/// Service pour gérer les données des singes
/// </summary>
public class MonkeyService
{
    private readonly HttpClient _httpClient;
    private List<Monkey> _monkeyList = new();

    public MonkeyService(IHttpClientFactory httpClientFactory)
    {
        _httpClient = httpClientFactory.CreateClient();
    }

    /// <summary>
    /// Récupère la liste de tous les singes
    /// </summary>
    public async Task<List<Monkey>> GetMonkeys()
    {
        if (_monkeyList?.Count > 0)
            return _monkeyList;

        var response = await _httpClient.GetAsync(
            "https://www.montemagno.com/monkeys.json");
        
        if (response.IsSuccessStatusCode)
        {
            _monkeyList = await response.Content.ReadFromJsonAsync(
                MonkeyContext.Default.ListMonkey) ?? [];
        }

        _monkeyList ??= [];
        return _monkeyList;
    }

    /// <summary>
    /// Récupère un singe par son nom
    /// </summary>
    public async Task<Monkey?> GetMonkey(string name)
    {
        var monkeys = await GetMonkeys();
        return monkeys.FirstOrDefault(m => 
            m.Name?.Equals(name, StringComparison.OrdinalIgnoreCase) == true);
    }

    /// <summary>
    /// Recherche des singes par localisation
    /// </summary>
    public async Task<List<Monkey>> SearchByLocation(string location)
    {
        var monkeys = await GetMonkeys();
        return monkeys.Where(m => 
            m.Location?.Contains(location, StringComparison.OrdinalIgnoreCase) == true)
            .ToList();
    }
}


/// <summary>
/// Modèle de données pour un singe
/// </summary>
public partial class Monkey
{
    public string? Name { get; set; }
    public string? Location { get; set; }
    public string? Details { get; set; }
    public string? Image { get; set; }
    public int Population { get; set; }
    public double Latitude { get; set; }
    public double Longitude { get; set; }
}


/// <summary>
/// Contexte de sérialisation JSON
/// </summary>
[JsonSerializable(typeof(List<Monkey>))]
internal sealed partial class MonkeyContext : JsonSerializerContext { }


/// <summary>
/// Tools pour interagir avec les données des singes
/// </summary>
[McpServerToolType]
public class MonkeyTools
{
    private readonly MonkeyService _monkeyService;

    public MonkeyTools(MonkeyService monkeyService)
    {
        _monkeyService = monkeyService;
    }

    /// <summary>
    /// Récupère la liste de tous les singes
    /// </summary>
    [McpServerTool, Description("Récupère la liste de tous les singes disponibles.")]
    public async Task<List<Monkey>> GetAllMonkeys()
    {
        return await _monkeyService.GetMonkeys();
    }

    /// <summary>
    /// Récupère les informations d'un singe spécifique
    /// </summary>
    [McpServerTool, Description("Récupère les informations détaillées d'un singe par son nom.")]
    public async Task<Monkey?> GetMonkeyByName(string name)
    {
        return await _monkeyService.GetMonkey(name);
    }

    /// <summary>
    /// Recherche des singes par localisation
    /// </summary>
    [McpServerTool, Description("Recherche des singes dans une localisation spécifique.")]
    public async Task<List<Monkey>> SearchMonkeysByLocation(string location)
    {
        return await _monkeyService.SearchByLocation(location);
    }

    /// <summary>
    /// Compte le nombre total de singes
    /// </summary>
    [McpServerTool, Description("Compte le nombre total de singes dans la base de données.")]
    public async Task<int> CountMonkeys()
    {
        var monkeys = await _monkeyService.GetMonkeys();
        return monkeys.Count;
    }
}

