import { Link, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";

import { spineColorFor } from "../utils/categoryColors";
import { addToCart } from "../api/cartApi";
import { addWishlist } from "../api/wishlistApi";


const CATEGORIES = [
  "All",
  "Programming",
  "AI",
  "Machine Learning",
  "Data Science",
  "Stories",
  "Competitive Exam Prep",
  "Education",
];

function BookCard({
  book,
  wishlistIds = [],
  refreshWishlist,
}) {

  const navigate = useNavigate();

  const spine = spineColorFor(book.category, CATEGORIES);

  const [addingWishlist, setAddingWishlist] =
    useState(false);

  const liked = useMemo(() => {

    return wishlistIds.includes(book._id);

  }, [wishlistIds, book._id]);

  const handleAddToCart = async (e) => {

    e.preventDefault();
    e.stopPropagation();

    try {

      await addToCart(book._id, 1);

      alert("Book added to cart.");

    }

    catch (error) {

      const detail =
        error.response?.data?.detail ||
        "Unable to add to cart";

      alert(detail);

      if (error.response?.status === 401) {

        navigate("/login");

      }

    }

  };

  const handleWishlist = async (e) => {

    e.preventDefault();
    e.stopPropagation();

    if (liked) return;

    try {

      setAddingWishlist(true);

      await addWishlist(book._id);

      if (refreshWishlist) {

        await refreshWishlist();

      }

    }

    catch (error) {

      if (error.response?.status === 401) {

        navigate("/login");

        return;

      }

      alert(
        error.response?.data?.detail ||
        "Unable to add to wishlist."
      );

    }

    finally {

      setAddingWishlist(false);

    }

  };

  return (
    <Link
      to={`/books/${book._id}`}
      className="block h-full" >

      <div
        className="
        group
        bg-[#FBF9F2]
        rounded-sm
        overflow-hidden
        border
        border-[#EDE7D9]
        shadow-[0_2px_8px_rgba(31,51,41,0.06)]
        transition-all
        duration-300
        hover:-translate-y-1.5
        hover:rotate-[-0.5deg]
        hover:shadow-[0_16px_28px_rgba(31,51,41,0.16)]
        flex
        flex-col
        h-full
      "
      >

        <div
          className="h-1"
          style={{
            backgroundColor: spine,
          }}
        />

        <div className="relative h-72 overflow-hidden bg-[#EDE7D9]">

          <button
            onClick={handleWishlist}
            disabled={liked || addingWishlist}
            className="
              absolute
              top-3
              right-3
              z-20
              w-11
              h-11
              rounded-full
              bg-[#FBF9F2]/95
              shadow-md
              flex
              items-center
              justify-center
              hover:scale-110
              transition-all
              duration-300
              disabled:cursor-default
            "
          >

            <span
              className={`
                text-2xl
                transition-transform
                duration-300
                ${liked ? "scale-110" : ""}
              `}
            >

              {liked ? "❤️" : "🤍"}

            </span>

          </button>

          <img
            src={book.image}
            alt={book.title}
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-500
              group-hover:scale-[1.04]
            "
          />

        </div>

        <div className="p-5 flex flex-col flex-1">

          <span
            className="
              inline-block
              w-fit
              text-xs
              font-medium
              px-2.5
              py-1
              rounded-sm
            "
            style={{
              backgroundColor: `${spine}1A`,
              color: spine,
            }}
          >
            {book.category}
          </span>

          <h2
            className="
              text-xl
              mt-3
              text-[#211F1B]
              leading-snug
              min-h-16
            "
            style={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 500,
            }}
          >
            {book.title}
          </h2>

          <p className="text-[#55524A] mt-2">

            {book.author}

          </p>

          <p className="text-[#8A8677] text-sm">

            {book.publisher}

          </p>

          <div className="flex justify-between items-center mt-5">

            <span
              className="text-2xl text-[#211F1B]"
              style={{
                fontFamily: "'Inter', monospace",
                fontWeight: 600,
              }}
            >
              ₹ {book.price}
            </span>

            <span
              className={`text-sm font-medium ${
                book.quantity > 0
                  ? "text-[#3B6D11]"
                  : "text-[#A32D2D]"
              }`}
            >
              {book.quantity > 0
                ? `Stock: ${book.quantity}`
                : "Out of stock"}
            </span>

          </div>

          <button
            onClick={handleAddToCart}
            disabled={book.quantity === 0}
            className="
              mt-4
              w-full
              bg-[#1F3329]
              hover:bg-[#2F4A3B]
              disabled:bg-[#B4B2A9]
              disabled:cursor-not-allowed
              text-[#F4EFE3]
              py-3
              rounded-sm
              text-sm
              font-medium
              transition-colors
              duration-300
            "
          >
            Add to Cart
          </button>

        </div>

      </div>
    </Link>
  );

}

export default BookCard;