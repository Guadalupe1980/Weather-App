//Este componente muestra las tarjetas de los próximos días.

function ForecastList({ dailyForecast = [] }) {
  const formatForecastDate = (date) => {
    return new Date(
      `${date}T00:00:00`,
    ).toLocaleDateString("es-MX", {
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
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
          {dailyForecast.map((day) => (
            <article
              key={day.id}
              className="bg-[#1e213a] p-4 text-center shadow-md transition hover:-translate-y-1"
            >
              <h3 className="capitalize">
                {formatForecastDate(day.date)}
              </h3>

              <img
                src={getWeatherIcon(day.icon)}
                alt={day.description}
                className="mx-auto my-3 h-20 w-20 object-contain"
              />

              <p className="mb-3 text-sm capitalize text-gray-300">
                {day.description}
              </p>

              <div className="flex justify-center gap-4">
                <span className="font-semibold">
                  {day.max} °C
                </span>

                <span className="text-gray-400">
                  {day.min} °C
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="text-gray-400">
          No hay pronósticos disponibles.
        </p>
      )}
    </section>
  );
}

export default ForecastList;