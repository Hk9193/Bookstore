function SearchBar({ search, setSearch }) {
  return (
    <div className="relative">
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A8677]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
        />
      </svg>

      <input
        type="text"
        placeholder="Search by title or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full pl-11 pr-4 py-3.5 bg-[#FBF9F2] border border-[#DEDACB] rounded-sm text-[#211F1B] placeholder:text-[#8A8677] focus:outline-none focus:border-[#B8934F] focus:ring-2 focus:ring-[#B8934F]/25 transition-all duration-200"
      />
    </div>
  );
}

export default SearchBar;
