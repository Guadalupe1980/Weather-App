import { useState } from "react";
import SearchForm from "../components/SearchForm";
import CurrentWeather from "../components/CurrentWeather";
import ForecastList from "../components/ForecastList";
import WeatherHighlights from "../components/WeatherHighlights";
import Footer from "../components/Footer";
import backgroundSky from "../assets/img/backgroundSky.png";

function Home({
  city,
  selectedCity,
  currentWeather,
  dailyForecast,
  loading,
  error,
  handleInputChange,
  handleSubmit,
}) {
  // Unidad seleccionada
  const [unit, setUnit] = useState("C");

  // Convierte la temperatura de Celsius a Fahrenheit
  const convertTemperature = (temperature) => {
    const value = Number(temperature);

    if (!Number.isFinite(value)) {
      return 0;
    }

    if (unit === "F") {
      return Math.round((value * 9) / 5 + 32);
    }

    return Math.round(value);
  };

  return (
    <main
      className="
        min-h-screen
        bg-[#100e1d]
        text-white

        md:grid
        md:grid-cols-[38%_62%]

        lg:grid-cols-[36%_64%]
        xl:grid-cols-[32%_68%]
      "
    >
      {/* Panel izquierdo */}
      <aside
        className="
          relative
          min-h-screen
          overflow-hidden
          bg-[#1e213a]
        "
      >
        {/* Fondo de nubes */}
        <img
          src={backgroundSky}
          alt=""
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            left-1/2
            top-0
            h-105
            w-130
            max-w-none
            -translate-x-1/2
            object-contain
            opacity-60
            lg:h-95
            lg:w-155
          "
        />

        <div
          className="
            relative
            z-10
            flex
            min-h-screen
            flex-col
            px-5
            py-5
            md:px-4
            md:py-4
            lg:px-6
            lg:py-6
          "
        >
          <SearchForm
            city={city}
            loading={loading}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
          />

          {loading && (
            <div className="flex flex-1 items-center justify-center">
              <p className="text-center text-sm text-gray-300">
                Loading weather information...
              </p>
            </div>
          )}

          {!loading && error && (
            <div className="flex flex-1 items-center justify-center">
              <p className="rounded-md bg-red-500/10 p-4 text-center text-red-400">
                {error}
              </p>
            </div>
          )}

          {!loading && !error && currentWeather && selectedCity && (
            <CurrentWeather
              currentWeather={currentWeather}
              selectedCity={selectedCity}
              unit={unit}
              convertTemperature={convertTemperature}
            />
          )}
        </div>
      </aside>

      {/* Panel derecho */}
      <section className="flex min-h-screen min-w-0 flex-col bg-[#100e1d]">
        <div className="flex-1 px-4 py-4 md:px-1 md:py-4 lg:px-6 lg:py-5 xl:px-10">
          {!loading && !error && currentWeather && selectedCity && (
            <div className="mx-auto w-full max-w-6xl">
              {/* Botones de unidades */}
              <header className="mb-3 flex justify-end md:mb-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setUnit("C")}
                    aria-pressed={unit === "C"}
                    className={`
                        flex
                        h-8
                        w-8
                        items-center
                        justify-center
                        rounded-full
                        text-xs
                        font-bold
                        transition
                        lg:h-10
                        lg:w-10
                        lg:text-sm
                        ${
                          unit === "C"
                            ? "bg-white text-[#1e213a]"
                            : "bg-[#585676] text-white"
                        }
                      `}
                  >
                    °C
                  </button>

                  <button
                    type="button"
                    onClick={() => setUnit("F")}
                    aria-pressed={unit === "F"}
                    className={`
                        flex
                        h-8
                        w-8
                        items-center
                        justify-center
                        rounded-full
                        text-xs
                        font-bold
                        transition
                        lg:h-10
                        lg:w-10
                        lg:text-sm
                        ${
                          unit === "F"
                            ? "bg-white text-[#1e213a]"
                            : "bg-[#585676] text-white"
                        }
                      `}
                  >
                    °F
                  </button>
                </div>
              </header>

              <ForecastList
                dailyForecast={dailyForecast}
                unit={unit}
                convertTemperature={convertTemperature}
              />

              <WeatherHighlights currentWeather={currentWeather} />
            </div>
          )}
        </div>

        <Footer />
      </section>
    </main>
  );
}

export default Home;
