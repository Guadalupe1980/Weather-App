//Separa la construcción de las URLs

const WEATHER_BASE_URL =
  "https://api.openweathermap.org/data/2.5";

/**
 * Construye las URLs para consultar OpenWeather.
 *
 * @param {object} city Ciudad seleccionada.
 * @param {number} city.lat Latitud.
 * @param {number} city.lon Longitud.
 * @param {string} apiKey Clave de OpenWeather.
 */

function createWeatherUrls(city, apiKey) {
  const parameters = new URLSearchParams({
    lat: String(city.lat),
    lon: String(city.lon),
    appid: apiKey,
    units: "metric",
    lang: "en",
  });

  return {
    currentUrl:
      `${WEATHER_BASE_URL}/weather?${parameters.toString()}`,

    forecastUrl:
      `${WEATHER_BASE_URL}/forecast?${parameters.toString()}`,
  };
}

export default createWeatherUrls;