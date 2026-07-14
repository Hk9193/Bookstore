import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getBookById } from "../api/bookApi";
import { addToCart } from "../api/cartApi";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function BookDetails() {

  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await getBookById(id);
        setBook(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchBook();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await addToCart(id, 1);
      alert("Added to cart");
    } catch (error) {
      const detail = error.response?.data?.detail || "Unable to add to cart";
      alert(detail);
      if (error.response?.status === 401) {
        navigate("/login");
      }
    }
  };

  if (!book) {

    return <h1 className="text-center mt-20">Loading...</h1>;

  }

  return (

    <>

      <Navbar />

      <div className="max-w-6xl mx-auto py-12 px-6">

        <div className="grid md:grid-cols-2 gap-10">

          <img
            src={book.image}
            alt={book.title}
            className="rounded-xl shadow-lg"
          />

          <div>

            <h1 className="text-4xl font-bold">

              {book.title}

            </h1>

            <p className="mt-3 text-xl text-gray-600">

              {book.author}

            </p>

            <p className="mt-2">

              Category : {book.category}

            </p>

            <p>

              Publisher : {book.publisher}

            </p>

            <p>

              Language : {book.language}

            </p>

            <p>

              Edition : {book.edition}

            </p>

            <h2 className="text-3xl text-blue-700 font-bold mt-6">

              ₹ {book.price}

            </h2>

            <p className="mt-6">

              {book.description}

            </p>

            <button
              onClick={handleAddToCart}
              className="mt-8 bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg"
            >
              Add To Cart
            </button>

          </div>

        </div>

      </div>

      <Footer />

    </>

  );

}

export default BookDetails;