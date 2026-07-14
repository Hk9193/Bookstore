function CategoryCard({ name, isActive, color, onSelect }) {
  return (
    <div
      onClick={onSelect}
      className={`group relative flex items-center gap-3 pl-3 pr-4 py-3 cursor-pointer border-b border-[#EDE7D9] transition-colors duration-200 ${
        isActive ? "bg-[#F1EEE3]" : "hover:bg-[#F7F5EE]"
      }`}
    >
      <span
        className="w-1.5 h-6 rounded-sm transition-all duration-200 group-hover:h-7"
        style={{ backgroundColor: color, opacity: isActive ? 1 : 0.45 }}
      />
      <span
        className={`text-[15px] transition-colors duration-200 ${
          isActive ? "text-[#211F1B] font-medium" : "text-[#55524A]"
        }`}
      >
        {name}
      </span>
    </div>
  );
}

export default CategoryCard;
