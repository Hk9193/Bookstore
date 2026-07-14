import { useState, useEffect } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import CategoryCard from "../components/CategoryCard";
import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";
import { spineColorFor } from "../utils/categoryColors";

import { getBooks } from "../api/bookApi";
import { getWishlist } from "../api/wishlistApi";

function Home() {
  const categories = [
    "All",
    "Programming",
    "AI",
    "Machine Learning",
    "Data Science",
    "Stories",
    "Competitive Exam Prep",
    "Education",
  ];

  const [books, setBooks] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const loadWishlist = async () => {

    try {

      const response = await getWishlist();

      const ids = response.data.map(book => book._id);

      setWishlistIds(ids);

    }

    catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    const fetchData = async () => {

          try {

            const booksResponse = await getBooks();

            setBooks(booksResponse.data?.books ?? []);

            await loadWishlist();

          }

          catch (error) {

            console.error(error);

          }

          finally {

            setLoading(false);

          }

    };

     fetchData();

  }, []);

  const filteredBooks = books.filter((book) => {
    const matchSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      selectedCategory === "All" ? true : book.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  return (
    <>
      <Navbar />
      <Hero />

      <div className="bg-[#F1EEE3] py-14">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-8">
          <div className="bg-[#FBF9F2] w-full md:w-64 rounded-sm shadow-[0_2px_10px_rgba(31,51,41,0.06)] border border-[#EDE7D9] h-fit">
            <h2
              className="text-xl px-5 pt-5 pb-3 text-[#211F1B]"
              style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }}
            >
              Categories
            </h2>

            {categories.map((category) => (
              <CategoryCard
                key={category}
                name={category}
                isActive={selectedCategory === category}
                color={spineColorFor(category, categories)}
                onSelect={() => setSelectedCategory(category)}
              />
            ))}
          </div>

          <div className="flex-1">
            <SearchBar search={search} setSearch={setSearch} />

            <h2
              className="text-2xl mt-9 mb-7 text-[#211F1B]"
              style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }}
            >
              Featured books
            </h2>

            {loading ? (
              <div className="flex flex-col items-center py-20 text-[#55524A]">
                <div className="w-8 h-8 border-2 border-[#B8934F] border-t-transparent rounded-full animate-spin mb-4" />
                Loading books...
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredBooks.length > 0 ? (
                  filteredBooks.map((book, index) => (
                    <div
                      key={book._id}
                      className="animate-fade-up"
                      style={{ animationDelay: `${Math.min(index, 6) * 0.06}s` }}
                    >
                      <BookCard book={book} wishlistIds={wishlistIds}refreshWishlist={loadWishlist}/>
                    </div>
                  ))
                ) : (
                  <p className="text-[#55524A] col-span-full text-center py-16">
                    No books found. Try a different search or category.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;
