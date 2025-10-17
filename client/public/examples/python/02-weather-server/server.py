"""
MCP Server Météo - Exemple 02
Serveur MCP avec appels API externes (National Weather Service)
"""

from typing import Any
import httpx
from mcp.server.fastmcp import FastMCP

# Initialiser le serveur
mcp = FastMCP("weather")

# Constantes
NWS_API_BASE = "https://api.weather.gov"
USER_AGENT = "mcp-weather-server/1.0"


async def make_nws_request(url: str) -> dict[str, Any] | None:
    """Effectue une requête vers l'API NWS avec gestion d'erreurs.
    
    Args:
        url: L'URL de l'API à interroger
        
    Returns:
        Les données JSON ou None en cas d'erreur
    """
    headers = {
        "User-Agent": USER_AGENT,
        "Accept": "application/geo+json"
    }
    
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(url, headers=headers, timeout=30.0)
            response.raise_for_status()
            return response.json()
        except httpx.HTTPError:
            return None
        except Exception:
            return None


def format_alert(feature: dict) -> str:
    """Formate une alerte météo en texte lisible.
    
    Args:
        feature: Les données de l'alerte
        
    Returns:
        L'alerte formatée
    """
    props = feature["properties"]
    return f"""
Event: {props.get('event', 'Unknown')}
Area: {props.get('areaDesc', 'Unknown')}
Severity: {props.get('severity', 'Unknown')}
Description: {props.get('description', 'No description available')}
Instructions: {props.get('instruction', 'No specific instructions provided')}
"""


@mcp.tool()
async def get_alerts(state: str) -> str:
    """Récupère les alertes météo pour un état américain.
    
    Args:
        state: Code à deux lettres de l'état (ex: CA, NY, TX)
        
    Returns:
        Les alertes actives ou un message si aucune alerte
    """
    url = f"{NWS_API_BASE}/alerts/active/area/{state}"
    data = await make_nws_request(url)
    
    if not data or "features" not in data:
        return "Impossible de récupérer les alertes ou aucune alerte trouvée."
    
    if not data["features"]:
        return f"Aucune alerte active pour l'état {state}."
    
    alerts = [format_alert(feature) for feature in data["features"]]
    return "\n---\n".join(alerts)


@mcp.tool()
async def get_forecast(latitude: float, longitude: float) -> str:
    """Récupère les prévisions météo pour une localisation.
    
    Args:
        latitude: Latitude de la localisation
        longitude: Longitude de la localisation
        
    Returns:
        Les prévisions météo formatées
    """
    # Récupérer le point de grille
    points_url = f"{NWS_API_BASE}/points/{latitude},{longitude}"
    points_data = await make_nws_request(points_url)
    
    if not points_data:
        return "Impossible de récupérer les données pour cette localisation."
    
    # Récupérer les prévisions
    forecast_url = points_data["properties"]["forecast"]
    forecast_data = await make_nws_request(forecast_url)
    
    if not forecast_data:
        return "Impossible de récupérer les prévisions détaillées."
    
    # Formater les périodes
    periods = forecast_data["properties"]["periods"]
    forecasts = []
    
    for period in periods[:5]:  # Seulement les 5 prochaines périodes
        forecast = f"""
{period['name']}:
Temperature: {period['temperature']}°{period['temperatureUnit']}
Wind: {period['windSpeed']} {period['windDirection']}
Forecast: {period['detailedForecast']}
"""
        forecasts.append(forecast)
    
    return "\n---\n".join(forecasts)


def main():
    """Point d'entrée principal."""
    mcp.run(transport='stdio')


if __name__ == "__main__":
    main()

