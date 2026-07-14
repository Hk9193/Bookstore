import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { addBook } from "../api/bookApi";

function AddBook() {

  const [book, setBook] = useState({
    title: "",
    author: "",
    category: "",
    publisher: "",
    language: "",
    edition: "",
    price: "",
    quantity: "",
    description: "",
  });

  const [image, setImage] = useState(null);

  const [preview, setPreview] = useState("");

  const handleChange = (e) => {

    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });

  };

  const handleImage = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    setImage(file);

    setPreview(URL.createObjectURL(file));

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        const token = localStorage.getItem("token");

        const formData = new FormData();

        formData.append("title", book.title);
        formData.append("author", book.author);
        formData.append("category", book.category);

        formData.append("publisher", book.publisher);
        formData.append("language", book.language);
        formData.append("edition", book.edition);

        formData.append("price", book.price);
        formData.append("quantity", book.quantity);
        formData.append("description", book.description);

        formData.append("image", image);

        const response = await addBook(
            formData,
            token
        );

        alert(response.data.message);

        setBook({
            title: "",
            author: "",
            category: "",
            publisher: "",
            language: "",
            edition: "",
            price: "",
            quantity: "",
            description: ""
        });

        setImage(null);
        setPreview("");

    }

    catch (error) {

        console.log(error);

        alert(
            error.response?.data?.detail ||
            "Book Upload Failed"
        );

    }

};

  return (

    <DashboardLayout>

      <div className="bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-4xl font-bold mb-8">

          Add New Book

        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* Image */}

          <div>

            <label className="font-semibold">

              Book Image

            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="mt-3"
            />

          </div>

          {preview && (

            <img
              src={preview}
              alt=""
              className="w-40 rounded-lg shadow"
            />

          )}

          {/* Grid */}

          <div className="grid md:grid-cols-2 gap-6">

            <div>

              <label>Title</label>

              <input
                name="title"
                onChange={handleChange}
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

            <div>

              <label>Author</label>

              <input
                name="author"
                onChange={handleChange}
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

            <div>

              <label>Category</label>

              <select
                name="category"
                onChange={handleChange}
                className="w-full border p-3 rounded-lg mt-2"
              >

                <option>Select</option>

                <option>Programming</option>

                <option>AI</option>

                <option>Machine Learning</option>

                <option>Data Science</option>
                <option>Stories</option>

                <option>Education</option>

                <option>Competitive Exam Prep</option>

              </select>

            </div>

            <div>

              <label>Publisher</label>

              <input
                name="publisher"
                onChange={handleChange}
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

            <div>

              <label>Language</label>

              <input
                name="language"
                onChange={handleChange}
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

            <div>

              <label>Edition</label>

              <input
                name="edition"
                onChange={handleChange}
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

            <div>

              <label>Price</label>

              <input
                type="number"
                name="price"
                onChange={handleChange}
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

            <div>

              <label>Quantity</label>

              <input
                type="number"
                name="quantity"
                onChange={handleChange}
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

          </div>

          <div>

            <label>Description</label>

            <textarea
              rows="5"
              name="description"
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2"
            />

          </div>

          <div className="flex gap-5">

            <button
              type="reset"
              className="bg-gray-500 text-white px-6 py-3 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
            >
              Save Book
            </button>

          </div>

        </form>

      </div>

    </DashboardLayout>

  );

}

export default AddBook;