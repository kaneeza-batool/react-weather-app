const Search = ({ search, setSearch, handleSearch }) => {
  return (
    <div className="flex items-center gap-2 bg-white/10 p-3 rounded-xl backdrop-blur-md">
      <input
        type="text"
        placeholder="Search for a city..."
        name="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 px-3 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-white/50"
      />
      <button
        onClick={handleSearch}
        className="px-4 py-2 bg-white text-indigo-700 font-semibold rounded-lg hover:bg-white/90 transition"
      >
        Search
      </button>
    </div>
  );
};

export default Search;
