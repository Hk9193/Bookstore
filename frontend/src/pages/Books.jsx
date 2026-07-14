import { useEffect, useMemo, useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CategoryCard from "../components/CategoryCard";
import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";

import { getBooks } from "../api/bookApi";
import { getWishlist } from "../api/wishlistApi";
import { spineColorFor } from "../utils/categoryColors";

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

const SORT_OPTIONS = [
  { value: "latest", label: "Latest" },
  { value: "price_low", label: "Price: Low → High" },
  { value: "price_high", label: "Price: High → Low" },
  { value: "az", label: "A - Z" },
];

function Books() {

  const [books, setBooks] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState("latest");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(true);

  const limit = 6;

  // ===========================
  // Load Wishlist
  // ===========================

  const loadWishlist = async () => {

    try {

      const response = await getWishlist();

      const ids = response.data.map((book) => book._id);

      setWishlistIds(ids);

    }

    catch (error) {

      console.log(error);

    }

  };

  // ===========================
  // Load Books
  // ===========================

    useEffect(() => {

    const fetchData = async () => {

      setLoading(true);

      try {

        const params = {

          search: search || undefined,

          category:
            selectedCategory !== "All"
              ? selectedCategory
              : undefined,

          sort,

          page,

          limit,

        };

        // Load books
        const booksResponse = await getBooks(params);

        setBooks(booksResponse.data.books);

        setTotal(booksResponse.data.total);

        setTotalPages(booksResponse.data.total_pages);

        // Load wishlist
        try {

          const wishlistResponse = await getWishlist();

          setWishlistIds(

            wishlistResponse.data.map(
              (book) => book._id
            )

          );

        }

        catch {

          // Ignore if user isn't logged in
          setWishlistIds([]);

        }

      }

      catch (error) {

        console.log(error);

        setBooks([]);

      }

      finally {

        setLoading(false);

      }

    };

    fetchData();

  }, [search, selectedCategory, sort, page]);

  // ===========================

  const pageNumbers = useMemo(() => {

    return Array.from(

      { length: totalPages },

      (_, index) => index + 1

    );

  }, [totalPages]);

  // ===========================

  return (

    <>

      <Navbar />

      <div className="bg-[#F1EEE3] py-10">

        <div className="max-w-7xl mx-auto px-6">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <h1
              className="text-3xl font-semibold text-[#211F1B]"
              style={{
                fontFamily: "'Fraunces', serif",
              }}
            >
              Book Catalog
            </h1>

            <div className="flex flex-col gap-3 sm:flex-row">

              <div className="w-full sm:w-80">

                <SearchBar

                  search={search}

                  setSearch={setSearch}

                />

              </div>

              <div className="w-full sm:w-64">

                <select

                  value={sort}

                  onChange={(e) => {

                    setSort(e.target.value);

                    setPage(1);

                  }}

                  className="w-full border border-[#EDE7D9] rounded-sm bg-white px-4 py-3"

                >

                  {

                    SORT_OPTIONS.map((option) => (

                      <option
                        key={option.value}
                        value={option.value}
                      >

                        {option.label}

                      </option>

                    ))

                  }

                </select>

              </div>

            </div>

          </div>

          <div className="grid gap-8 pt-8 md:grid-cols-[280px_1fr]">

            {/* Sidebar */}

            <aside className="bg-[#FBF9F2] rounded-sm border border-[#EDE7D9] shadow h-fit">

              <div className="px-5 pt-5 pb-3">

                <h2
                  className="text-xl"
                  style={{
                    fontFamily: "'Fraunces', serif",
                  }}
                >

                  Categories

                </h2>

              </div>

              {

                CATEGORIES.map((category) => (

                  <CategoryCard

                    key={category}

                    name={category}

                    isActive={
                      selectedCategory === category
                    }

                    color={spineColorFor(
                      category,
                      CATEGORIES
                    )}

                    onSelect={() => {

                      setSelectedCategory(category);

                      setPage(1);

                    }}

                  />

                ))

              }

            </aside>

            {/* Books */}

            <section>

              <div className="flex justify-between mb-6">

                <p className="text-sm text-[#55524A]">

                  Showing {books.length} of {total} books

                </p>

              </div>

              {

                loading

                ?

                <div className="flex flex-col items-center py-24">

                  <div className="w-10 h-10 border-2 border-[#B8934F] border-t-transparent rounded-full animate-spin mb-4"/>

                  Loading Books...

                </div>

                :

                books.length > 0

                ?

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

                  {

                    books.map((book) => (

                      <BookCard

                        key={book._id}

                        book={book}

                        wishlistIds={wishlistIds}

                        refreshWishlist={loadWishlist}

                      />

                    ))

                  }

                </div>

                :

                <div className="text-center py-20">

                  <h2 className="text-2xl">

                    No Books Found

                  </h2>

                </div>

              }

              <div className="mt-10 flex justify-center gap-3">

                <button

                  disabled={page === 1}

                  onClick={() =>
                    setPage((p) => p - 1)
                  }

                  className="border px-4 py-2 rounded"

                >

                  Previous

                </button>

                {

                  pageNumbers.map((number) => (

                    <button

                      key={number}

                      onClick={() =>
                        setPage(number)
                      }

                      className={`px-4 py-2 rounded ${
                        page === number
                          ? "bg-[#1F3329] text-white"
                          : "border"
                      }`}

                    >

                      {number}

                    </button>

                  ))

                }

                <button

                  disabled={page === totalPages}

                  onClick={() =>
                    setPage((p) => p + 1)
                  }

                  className="border px-4 py-2 rounded"

                >

                  Next

                </button>

              </div>

            </section>

          </div>

        </div>

      </div>

      <Footer />

    </>

  );

}

export default Books;