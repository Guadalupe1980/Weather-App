//transforma la información

function createDailyForecast(forecastList = []) {
  // Agrupa los pronósticos utilizando la fecha como llave
  const groupedDays = forecastList.reduce(
    (days, forecast) => {
      const date = forecast.dt_txt.split(" ")[0];

      // Si la fecha todavía no existe, crea un arreglo
      if (!days[date]) {
        days[date] = [];
      }

      // Agrega el pronóstico dentro del día correspondiente
      days[date].push(forecast);

      return days;
    },
    {},
  );

  return Object.values(groupedDays)
    // Omite el día actual y toma los próximos cinco
    .slice(1, 6)
    .map((dayForecasts) => {
      // Selecciona el pronóstico de las 12:00 o el primero disponible
      const mainForecast =
        dayForecasts.find((forecast) =>
          forecast.dt_txt.includes("12:00:00"),
        ) || dayForecasts[0];

      // Obtiene la temperatura máxima del día
      const maximumTemperature = Math.max(
        ...dayForecasts.map(
          (forecast) => forecast.main.temp_max,
        ),
      );

      // Obtiene la temperatura mínima del día
      const minimumTemperature = Math.min(
        ...dayForecasts.map(
          (forecast) => forecast.main.temp_min,
        ),
      );

      // Devuelve un objeto más sencillo para Home
      return {
        id: mainForecast.dt,
        date: mainForecast.dt_txt.split(" ")[0],
        max: Math.round(maximumTemperature),
        min: Math.round(minimumTemperature),
        description:
          mainForecast.weather[0].description,
        icon: mainForecast.weather[0].icon,
      };
    });
}

export default createDailyForecast;