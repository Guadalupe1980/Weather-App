//contiene únicamente el input y el botón de búsqueda

function SearchForm({
  city,
  loading,
  handleInputChange,
  handleSubmit,
}) {
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row"
    >
      {/* Input donde el usuario escribe la ciudad */}
      <input
        type="text"
        value={city}
        onChange={handleInputChange}
        placeholder="Buscar una ciudad"
        className="w-full bg-white px-4 py-3 text-black outline-none"
      />

      {/* Botón que envía el formulario */}
      <button
        type="submit"
        disabled={loading}
        className="bg-[#6e5dfc] px-5 py-3 font-semibold transition hover:bg-[#5948e8] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Buscando..." : "Buscar"}
      </button>
    </form>
  );
}

export default SearchForm;