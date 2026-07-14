import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  getWishlist,
  removeWishlist,
} from "../api/wishlistApi";

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);

  const [loading, setLoading] = useState(true);

  

  const loadWishlist = async () => {

    try {

      const response = await getWishlist();

      setWishlist(response.data);

    }

    catch (error) {

      console.log(error);

    }

    finally {

      setLoading(false);

    }

  };
  useEffect(() => {
    // call loadWishlist from an async callback to avoid setting state
    // synchronously within the effect body (prevents cascading renders)
    const fetchWishlist = async () => {
      await loadWishlist();
    };
    fetchWishlist();

  }, []);

  const removeBook = async (id) => {

    try {

      await removeWishlist(id);

      setWishlist(

        wishlist.filter(

          (book) => book._id !== id

        )

      );

    }

    catch (error) {

      console.log(error);

    }

  };

  return (

    <>

      <Navbar />

      <div className="min-h-screen bg-[#F4EFE3] py-12">

        <div className="max-w-7xl mx-auto px-6">

          <div className="flex justify-between items-center mb-10">

            <div>

              <h1
                className="text-5xl text-[#1F3329]"
                style={{
                  fontFamily: "'Fraunces', serif",
                }}
              >
                My Wishlist
              </h1>

              <p className="text-[#6A675E] mt-2">

                Save books to purchase later.

              </p>

            </div>

            <div
              className="
              bg-[#1F3329]
              text-white
              px-5
              py-3
              rounded
              "
            >
              {wishlist.length} Books
            </div>

          </div>

          {

            loading ?

            (

              <h2 className="text-center text-2xl">

                Loading Wishlist...

              </h2>

            )

            :

            wishlist.length === 0 ?

            (

              <div
                className="
                bg-[#FBF9F2]
                rounded-xl
                py-24
                text-center
                shadow
                "
              >

                <div className="text-7xl">

                  ❤️

                </div>

                <h2
                  className="text-3xl mt-6"
                  style={{
                    fontFamily: "'Fraunces', serif",
                  }}
                >
                  Your Wishlist is Empty
                </h2>

                <p className="mt-3 text-gray-600">

                  Explore books and save your favourites.

                </p>

                <Link
                  to="/books"
                  className="
                  inline-block
                  mt-8
                  bg-[#9B3D3D]
                  text-white
                  px-8
                  py-3
                  rounded
                  hover:bg-[#823232]
                  "
                >
                  Browse Books
                </Link>

              </div>

            )

            :

            (

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                {

                  wishlist.map((book) => (

                    <div
                      key={book._id}
                      className="
                      bg-[#FBF9F2]
                      rounded-lg
                      overflow-hidden
                      shadow-md
                      hover:shadow-xl
                      transition
                      "
                    >

                      <img
                        src={book.image}
                        alt={book.title}
                        className="h-72 w-full object-cover"
                      />

                      <div className="p-5">

                        <h2
                          className="text-xl"
                          style={{
                            fontFamily: "'Fraunces', serif",
                          }}
                        >
                          {book.title}
                        </h2>

                        <p className="mt-2 text-gray-600">

                          {book.author}

                        </p>

                        <p className="text-sm text-gray-500">

                          {book.publisher}

                        </p>

                        <h3 className="mt-4 text-2xl font-bold text-[#1F3329]">

                          ₹ {book.price}

                        </h3>

                        <div className="flex gap-3 mt-6">

                          <Link
                            to={`/books/${book._id}`}
                            className="
                            flex-1
                            bg-[#1F3329]
                            text-white
                            py-3
                            rounded
                            text-center
                            hover:bg-[#2B4638]
                            "
                          >
                            View
                          </Link>

                          <button
                            onClick={() => removeBook(book._id)}
                            className="
                            px-5
                            bg-[#9B3D3D]
                            text-white
                            rounded
                            hover:bg-[#7E2F2F]
                            "
                          >
                            ✕

                          </button>

                        </div>

                      </div>

                    </div>

                  ))

                }

              </div>

            )

          }

        </div>

      </div>

      <Footer />

    </>

  );

}

export default Wishlist;