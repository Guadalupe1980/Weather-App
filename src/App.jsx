import { useState } from "react";
import useFetch from "./hooks/useFetch";
import Home from "./pages/Home";
import createDailyForecast from "./utils/createDailyForecast";
import createWeatherUrls from "./services/weatherApi";

function App() {
  const [city, setCity] = useState("");
  const [selectedCity, setSelectedCity] = useState(null);
  const [searchError, setSearchError] = useState(null);

  // URLs que activan las consultas meteorológicas
  const [currentUrl, setCurrentUrl] = useState("");
  const [forecastUrl, setForecastUrl] = useState("");

  // Carga la lista local de ciudades(json)
  const {
    data: citiesData,
    loading: citiesLoading,
    error: citiesError,
  } = useFetch("/data/cities.json");

  // Consulta el clima actual(Api)
  const {
    data: currentWeather,
    loading: currentLoading,
    error: currentError,
  } = useFetch(currentUrl);

  // Consulta el pronóstico de cinco días(Api)
  const {
    data: forecastData,
    loading: forecastLoading,
    error: forecastError,
  } = useFetch(forecastUrl);

  // Actualiza el estado cuando el usuario escribe
  const handleInputChange = (event) => {
    setCity(event.target.value);
  };

  // Se ejecuta cuando el usuario envía el formulario
  const handleSubmit = (event) => {
    event.preventDefault();

    // Limpia espacios y convierte la búsqueda a minúsculas
    const cleanCity = city.trim().toLowerCase();

    // Evita buscar con el input vacío
    if (!cleanCity) {
      setSearchError(
        "Escribe el nombre de una ciudad",
      );
      return;
    }

    // Evita buscar antes de que cities.json termine de cargar
    if (!citiesData) {
      setSearchError(
        "Las ciudades todavía están cargando",
      );
      return;
    }

    // Busca la ciudad dentro del archivo JSON
    const cityFound = citiesData.find(
      (cityItem) =>
        cityItem.name.toLowerCase() === cleanCity,
    );

    // Se ejecuta cuando la ciudad no existe
    if (!cityFound) {
      setSearchError("No se encontró la ciudad");
      setSelectedCity(null);
      setCurrentUrl("");
      setForecastUrl("");
      return;
    }

    const API_KEY = "3970b86f675a905b17b446715b40adee";

    // Construye las dos URLs meteorológicas
    const {
      currentUrl: generatedCurrentUrl,
      forecastUrl: generatedForecastUrl,
    } = createWeatherUrls(cityFound, API_KEY);

    // Guarda la ciudad seleccionada
    setSelectedCity(cityFound);

    // Activa las consultas de useFetch
    setCurrentUrl(generatedCurrentUrl);
    setForecastUrl(generatedForecastUrl);

    // Limpia cualquier error anterior
    setSearchError(null);
  };

  // Convierte los registros de tres horas en un pronóstico por día
  const dailyForecast = createDailyForecast(
    forecastData?.list || [],
  );

  // Será true si cualquiera de las consultas está cargando
  const loading =
    citiesLoading ||
    currentLoading ||
    forecastLoading;

  // Muestra el primer error disponible
  const error =
    searchError ||
    citiesError ||
    currentError ||
    forecastError;

  return (
    <Home
      city={city}
      selectedCity={selectedCity}
      currentWeather={currentWeather}
      dailyForecast={dailyForecast}
      loading={loading}
      error={error}
      handleInputChange={handleInputChange}
      handleSubmit={handleSubmit}
    />
  );
}

export default App;