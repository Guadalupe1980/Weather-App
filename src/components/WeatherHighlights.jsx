//Este componente muestra viento, humedad, visibilidad y presión.

function WeatherHighlights({ currentWeather }) {
  if (!currentWeather) {
    return null;
  }

  const humidity =
    currentWeather.main?.humidity ?? 0;

  const visibility = currentWeather.visibility
    ? (currentWeather.visibility / 1000).toFixed(1)
    : "0.0";

  return (
    <section className="mt-10">
      <h2 className="mb-5 text-2xl font-bold">
        Datos destacados de hoy
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        {/* Viento */}
        <article className="bg-[#1e213a] p-7 text-center">
          <p className="text-gray-300">
            Velocidad del viento
          </p>

          <p className="mt-5 text-5xl font-bold">
            {currentWeather.wind?.speed ?? 0}

            <span className="ml-2 text-2xl font-normal">
              m/s
            </span>
          </p>

          <p className="mt-5 text-gray-400">
            Dirección:{" "}
            {currentWeather.wind?.deg ?? 0}°
          </p>
        </article>

        {/* Humedad */}
        <article className="bg-[#1e213a] p-7 text-center">
          <p className="text-gray-300">
            Humedad
          </p>

          <p className="mt-5 text-5xl font-bold">
            {humidity}

            <span className="text-2xl">
              %
            </span>
          </p>

          <div className="mt-6">
            <div className="mb-2 flex justify-between text-xs text-gray-400">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-gray-600">
              <div
                className="h-full rounded-full bg-yellow-300"
                style={{
                  width: `${humidity}%`,
                }}
              />
            </div>
          </div>
        </article>

        {/* Visibilidad */}
        <article className="bg-[#1e213a] p-7 text-center">
          <p className="text-gray-300">
            Visibilidad
          </p>

          <p className="mt-5 text-5xl font-bold">
            {visibility}

            <span className="ml-2 text-2xl font-normal">
              km
            </span>
          </p>
        </article>

        {/* Presión */}
        <article className="bg-[#1e213a] p-7 text-center">
          <p className="text-gray-300">
            Presión atmosférica
          </p>

          <p className="mt-5 text-5xl font-bold">
            {currentWeather.main?.pressure ?? 0}

            <span className="ml-2 text-2xl font-normal">
              hPa
            </span>
          </p>
        </article>
      </div>
    </section>
  );
}

export default WeatherHighlights;