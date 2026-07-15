// Este componente muestra el clima actual en el panel izquierdo.

function CurrentWeather({
  currentWeather,
  selectedCity,
  unit,
  convertTemperature,
}) {
  const formatCurrentDate = () => {
    return new Date().toLocaleDateString("en-US", {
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
      <section className="mt-16 flex flex-col items-center justify-center text-center text-gray-400">
        <p className="text-5xl">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="4rem"
            viewBox="0 -960 960 960"
            width="4rem"
            fill="white"
          >
            <path d="M440-760v-160h80v160h-80Zm266 110-56-56 113-114 56 57-113 113Zm54 210v-80h160v80H760Zm3 299L650-254l56-56 114 112-57 57ZM254-650 141-763l57-57 112 114-56 56Zm-14 450h180q25 0 42.5-17.5T480-260q0-25-17-42.5T421-320h-51l-20-48q-14-33-44-52.5T240-440q-50 0-85 35t-35 85q0 50 35 85t85 35Zm0 80q-83 0-141.5-58.5T40-320q0-83 58.5-141.5T240-520q60 0 109.5 32.5T423-400q58 0 97.5 43T560-254q-2 57-42.5 95.5T420-120H240Zm320-134q-5-20-10-39t-10-39q45-19 72.5-59t27.5-89q0-66-47-113t-113-47q-60 0-105 39t-53 99q-20-5-41-9t-41-9q14-88 82.5-144T480-720q100 0 170 70t70 170q0 77-44 138.5T560-254Zm-79-226Z" />
          </svg>
        </p>

        <p className="mt-5">Type in a city to check its weather.</p>
      </section>
    );
  }

  return (
    <section className="mt-12 flex flex-col items-center text-center">
      <img
        src={getWeatherIcon(currentWeather.weather?.[0]?.icon)}
        alt={currentWeather.weather?.[0]?.description || "Estado del clima"}
        className="h-44 w-44 object-contain"
      />

      {/* Temperatura actual */}
      <p className="mt-7 text-7xl font-semibold">
        {convertTemperature(currentWeather.main?.temp ?? 0)}

        <span className="text-4xl font-normal text-gray-400">°{unit}</span>
      </p>

      <p className="mt-8 text-2xl capitalize text-gray-300">
        {currentWeather.weather?.[0]?.description}
      </p>

      <div className="mt-12 text-gray-400">
        <p className="capitalize">Today · {formatCurrentDate()}</p>

        <p className="mt-6 flex items-center justify-center gap-2">
          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="gray"
            >
              <path d="M536.5-503.5Q560-527 560-560t-23.5-56.5Q513-640 480-640t-56.5 23.5Q400-593 400-560t23.5 56.5Q447-480 480-480t56.5-23.5ZM480-186q122-112 181-203.5T720-552q0-109-69.5-178.5T480-800q-101 0-170.5 69.5T240-552q0 71 59 162.5T480-186Zm0 106Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z" />
            </svg>
          </span>

          <span>
            {selectedCity.name}, {selectedCity.country}
          </span>
        </p>
      </div>
    </section>
  );
}

export default CurrentWeather;
