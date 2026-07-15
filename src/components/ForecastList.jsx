// Este componente muestra las tarjetas de los próximos días.

function ForecastList({ dailyForecast = [], unit, convertTemperature }) {
  const formatForecastDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  };

  const getWeatherIcon = (icon) => {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  };

  return (
    <section>
      {dailyForecast.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 p-10 sm:grid-cols-3 xl:grid-cols-5">
          {dailyForecast.map((day) => (
            <article
              key={day.id}
              className="bg-[#1e213a] p-3 text-center shadow-md transition hover:-translate-y-1"
            >
              <h3 className="capitalize">{formatForecastDate(day.date)}</h3>

              <img
                src={getWeatherIcon(day.icon)}
                alt={day.description}
                className="mx-auto my-3 h-20 w-20 object-contain"
              />

              <div className="flex justify-center gap-4">
                {/* Temperatura máxima */}
                <span className="font-semibold">
                  {convertTemperature(day.max)} °{unit}
                </span>

                {/* Temperatura mínima */}
                <span className="text-gray-400">
                  {convertTemperature(day.min)} °{unit}
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No hay pronósticos disponibles.</p>
      )}
    </section>
  );
}

export default ForecastList;
