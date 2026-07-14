//Este componente muestra el clima actual en el panel izquierdo.

function CurrentWeather({
  currentWeather,
  selectedCity,
}) {
  const formatCurrentDate = () => {
    return new Date().toLocaleDateString("es-MX", {
      weekday: "long",
      day: "numeric",
      month: "short",
    });
  };

  const getWeatherIcon = (icon) => {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  };

  if (!currentWeather || !selectedCity) {
    return (
      <section className="mt-16 text-center text-gray-400">
        <p className="text-5xl">🌦️</p>

        <p className="mt-5">
          Escribe una ciudad para consultar su clima.
        </p>
      </section>
    );
  }

  return (
    <section className="mt-12 flex flex-col items-center text-center">
      <img
        src={getWeatherIcon(
          currentWeather.weather?.[0]?.icon,
        )}
        alt={
          currentWeather.weather?.[0]?.description ||
          "Estado del clima"
        }
        className="h-44 w-44 object-contain"
      />

      <p className="mt-7 text-7xl font-semibold">
        {Math.round(currentWeather.main?.temp ?? 0)}

        <span className="text-4xl font-normal text-gray-400">
          °C
        </span>
      </p>

      <p className="mt-8 text-2xl capitalize text-gray-300">
        {currentWeather.weather?.[0]?.description}
      </p>

      <div className="mt-12 text-gray-400">
        <p className="capitalize">
          Hoy · {formatCurrentDate()}
        </p>

        <p className="mt-6 flex items-center justify-center gap-2">
          <span>📍</span>

          <span>
            {selectedCity.name}, {selectedCity.country}
          </span>
        </p>
      </div>
    </section>
  );
}

export default CurrentWeather;