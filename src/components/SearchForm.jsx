import { useState } from "react";

function SearchForm({
  city,
  selectedCity,
  loading,
  locationLoading = false,
  locationError = "",
  handleInputChange,
  handleSubmit,
  handleCurrentLocation,
}) {
  const [showSearch, setShowSearch] = useState(false);

  const openSearch = () => {
    setShowSearch(true);
  };

  const closeSearch = () => {
    setShowSearch(false);
  };

  const onSubmit = (event) => {
    event.preventDefault();

    if (!city.trim()) return;

    handleSubmit(event);
    setShowSearch(false);
  };

  return (
    <>
      {/* Barra normal */}
      <div className="relative z-30 flex w-full items-center justify-between">
        <button
          type="button"
          onClick={openSearch}
          className="
            bg-[#6e707a]
            px-4
            py-2
            text-xs
            font-medium
            text-white
            shadow-md
            transition
            hover:bg-[#7d7f89]
            active:scale-95
          "
        >
          Search for Places
        </button>

        {/* Botón de ubicación con IPinfo */}
        <button
          type="button"
          onClick={handleCurrentLocation}
          disabled={loading || locationLoading}
          aria-label="Use current location"
          title="Use current location"
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-[#6e707a]
            text-white
            shadow-md
            transition
            hover:bg-[#7d7f89]
            active:scale-95
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {locationLoading ? (
            <span
              className="
                h-5
                w-5
                animate-spin
                rounded-full
                border-2
                border-white/30
                border-t-white
              "
            />
          ) : (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-6 w-6 fill-current"
            >
              <path
                fillRule="evenodd"
                d="
                  M11 2.05V1a1 1 0 1 1 2 0v1.05
                  A10.02 10.02 0 0 1 21.95 11H23
                  a1 1 0 1 1 0 2h-1.05
                  A10.02 10.02 0 0 1 13 21.95V23
                  a1 1 0 1 1-2 0v-1.05
                  A10.02 10.02 0 0 1 2.05 13H1
                  a1 1 0 1 1 0-2h1.05
                  A10.02 10.02 0 0 1 11 2.05ZM12 20
                  a8 8 0 1 0 0-16
                  8 8 0 0 0 0 16Z
                "
                clipRule="evenodd"
              />

              <path d="M12 8.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Z" />
            </svg>
          )}
        </button>
      </div>

      {/* Fondo completo del buscador */}
      {showSearch && (
        <div
          className="
            absolute
            inset-0
            z-50
            min-h-full
            bg-[#1e213a]
            px-5
            py-5
          "
        >
          {/* Botón cerrar */}
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="
              ml-auto
              block
              text-2xl
              leading-none
              text-[#a09fb1]
              transition
              hover:text-white
            "
          >
            ×
          </button>

          {/* Formulario */}
          <form onSubmit={onSubmit} className="mt-4 flex items-center gap-3">
            <label className="relative min-w-0 flex-1">
              {/* Ícono */}
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="
                  absolute
                  left-3
                  top-1/2
                  h-4
                  w-4
                  -translate-y-1/2
                  fill-[#616475]
                "
              >
                <path
                  fillRule="evenodd"
                  d="
                    M10.5 4a6.5 6.5 0 1 0 3.98 11.64
                    l4.94 4.94a1 1 0 0 0 1.42-1.42
                    l-4.94-4.94A6.5 6.5 0 0 0 10.5 4Zm-4.5
                    6.5a4.5 4.5 0 1 1 9 0
                    4.5 4.5 0 0 1-9 0Z
                  "
                  clipRule="evenodd"
                />
              </svg>

              <input
                type="text"
                value={city}
                onChange={handleInputChange}
                placeholder="search location"
                autoFocus
                autoComplete="off"
                className="
                  h-10
                  w-full
                  border
                  border-[#616475]
                  bg-transparent
                  pl-9
                  pr-2
                  text-xs
                  text-white
                  outline-none
                  placeholder:text-[#a09fb1]
                  focus:border-white
                "
              />
            </label>

            <button
              type="submit"
              disabled={loading || !city.trim()}
              className="
                h-10
                bg-[#3c47e9]
                px-4
                text-xs
                font-semibold
                text-white
                transition
                hover:bg-[#505bea]
                active:scale-95
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {loading ? "..." : "Search"}
            </button>
          </form>

          {/* Ciudad seleccionada */}
          {selectedCity && (
            <button
              type="button"
              onClick={closeSearch}
              className="
                mt-7
                w-full
                py-2
                text-center
                text-xs
                font-medium
                text-white
                transition
                hover:bg-[#3c3f58]
              "
            >
              {typeof selectedCity === "string"
                ? selectedCity
                : `${selectedCity.name || selectedCity.city || ""}${
                    selectedCity.country ? `, ${selectedCity.country}` : ""
                  }`}
            </button>
          )}

          {/* Error de IPinfo */}
          {locationError && (
            <p className="mt-4 text-center text-xs text-red-400">
              {locationError}
            </p>
          )}
        </div>
      )}
    </>
  );
}

export default SearchForm;
