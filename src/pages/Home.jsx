import SearchForm from "../components/SearchForm";
import CurrentWeather from "../components/CurrentWeather";
import ForecastList from "../components/ForecastList";
import WeatherHighlights from "../components/WeatherHighlights";
import Footer from "../components/Footer";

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
  return (
    <>
   
    <main className="min-h-screen bg-[#100e1d] text-white lg:grid lg:grid-cols-[330px_1fr]">
      {/* Panel izquierdo */}
      <aside className="min-h-screen bg-[#1e213a] p-6">
        <SearchForm
          city={city}
          loading={loading}
          handleInputChange={handleInputChange}
          handleSubmit={handleSubmit}
        />

        {loading && (
          <p className="mt-8 text-center text-gray-300">
            Cargando información meteorológica...
          </p>
        )}

        {!loading && error && (
          <p className="mt-8 rounded-md bg-red-500/10 p-4 text-center text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && (
          <CurrentWeather
            currentWeather={currentWeather}
            selectedCity={selectedCity}
          />
        )}
      </aside>

      {/* Panel derecho */}
      <section className="p-6 md:p-10 lg:p-12">
        {!loading &&
          !error &&
          currentWeather &&
          selectedCity && (
            <>
              <header className="mb-8 flex items-center justify-between">
                <div className="flex gap-3">
                  <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-bold text-[#1e213a]"
                  >
                    °C
                  </button>

                  <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#585676] font-bold"
                  >
                    °F
                  </button>
                </div>
              </header>

              <ForecastList
                dailyForecast={dailyForecast}
              />

              <WeatherHighlights
                currentWeather={currentWeather}
              />
            </>
          )}
      </section>
    </main>
    <Footer />
     </>
  );
}

export default Home;