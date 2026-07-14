import { Link } from "react-router-dom";

function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <div className="flex flex-col gap-4 rounded-sm border border-[#EDE7D9] bg-[#FBF9F2] p-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-4">
        <img
          src={item.image}
          alt={item.title}
          className="h-24 w-20 object-cover rounded-sm border border-[#EDE7D9]"
        />
        <div>
          <Link to={`/books/${item.book_id}`} className="text-lg font-semibold text-[#211F1B] hover:text-[#7A2E2E]">
            {item.title}
          </Link>
          <p className="text-sm text-[#55524A]">{item.author}</p>
          <p className="mt-2 text-sm font-medium text-[#1F3329]">₹ {item.price}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 md:justify-end">
        <div className="flex items-center rounded-sm border border-[#EDE7D9] bg-white">
          <button
            className="px-3 py-2 text-lg"
            onClick={() => onQuantityChange(item.book_id, item.quantity - 1)}
          >
            −
          </button>
          <span className="min-w-10 text-center text-sm">{item.quantity}</span>
          <button
            className="px-3 py-2 text-lg"
            onClick={() => onQuantityChange(item.book_id, item.quantity + 1)}
          >
            +
          </button>
        </div>

        <button
          className="rounded-sm border border-[#EDE7D9] px-4 py-2 text-sm text-[#7A2E2E]"
          onClick={() => onRemove(item.book_id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;
