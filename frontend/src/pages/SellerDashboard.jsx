import DashboardLayout from "../layouts/DashboardLayout";
import { Link } from "react-router-dom";

import {
  FaBook,
  FaShoppingCart,
  FaRupeeSign,
  FaClock,
  FaChartLine,
  FaPlus,
} from "react-icons/fa";

function SellerDashboard() {

  const stats = [

    {
      title: "Total Books",
      value: 128,
      icon: <FaBook />,
      color: "text-blue-600",
    },

    {
      title: "Orders",
      value: 356,
      icon: <FaShoppingCart />,
      color: "text-green-600",
    },

    {
      title: "Revenue",
      value: "₹1,52,450",
      icon: <FaRupeeSign />,
      color: "text-yellow-500",
    },

    {
      title: "Pending Orders",
      value: 18,
      icon: <FaClock />,
      color: "text-red-500",
    },

  ];

  const books = [

    {
      id: 1,
      title: "Python Programming",
      category: "Programming",
      price: 499,
      stock: 12,
    },

    {
      id: 2,
      title: "Machine Learning",
      category: "AI",
      price: 699,
      stock: 8,
    },

    {
      id: 3,
      title: "React Development",
      category: "Programming",
      price: 599,
      stock: 15,
    },

  ];

  const orders = [

    {
      id: 1,
      customer: "Rahul Sharma",
      book: "Python Programming",
      amount: 499,
      status: "Delivered",
    },

    {
      id: 2,
      customer: "Priya Patel",
      book: "Machine Learning",
      amount: 699,
      status: "Pending",
    },

    {
      id: 3,
      customer: "Amit Verma",
      book: "React Development",
      amount: 599,
      status: "Delivered",
    },

  ];

  return (

    <DashboardLayout>

      {/* Header */}

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1
            className="text-4xl text-[#1F3329]"
            style={{
              fontFamily: "'Fraunces', serif",
            }}
          >
            Seller Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your bookstore efficiently.
          </p>

        </div>

        <Link
          to="/seller/add-book"
          className="
          flex
          items-center
          gap-2
          bg-[#1F3329]
          hover:bg-[#2E473A]
          text-white
          px-6
          py-3
          rounded-lg
          transition
          "
        >
          <FaPlus />
          Add New Book
        </Link>

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

        {

          stats.map((item, index) => (

            <div
              key={index}
              className="
              bg-white
              rounded-xl
              shadow-md
              p-6
              hover:shadow-xl
              duration-300
              flex
              justify-between
              items-center
              "
            >

              <div>

                <p className="text-gray-500">

                  {item.title}

                </p>

                <h2 className="text-3xl font-bold mt-2">

                  {item.value}

                </h2>

              </div>

              <div className={`text-5xl ${item.color}`}>

                {item.icon}

              </div>

            </div>

          ))

        }

      </div>

      {/* Quick Actions */}

      <h2
        className="text-2xl mb-5"
        style={{
          fontFamily: "'Fraunces', serif",
        }}
      >
        Quick Actions
      </h2>

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <Link
          to="/seller/my-books"
          className="
          bg-white
          rounded-xl
          shadow-md
          p-8
          text-center
          hover:shadow-xl
          transition
          "
        >

          <FaBook className="text-4xl mx-auto text-[#1F3329]" />

          <h3 className="mt-4 font-semibold">

            My Books

          </h3>

        </Link>

        <Link
          to="/seller/orders"
          className="
          bg-white
          rounded-xl
          shadow-md
          p-8
          text-center
          hover:shadow-xl
          transition
          "
        >

          <FaShoppingCart className="text-4xl mx-auto text-green-600" />

          <h3 className="mt-4 font-semibold">

            Orders

          </h3>

        </Link>

        <Link
          to="/seller/revenue"
          className="
          bg-white
          rounded-xl
          shadow-md
          p-8
          text-center
          hover:shadow-xl
          transition
          "
        >

          <FaRupeeSign className="text-4xl mx-auto text-yellow-500" />

          <h3 className="mt-4 font-semibold">

            Revenue

          </h3>

        </Link>

        <Link
          to="/seller/analytics"
          className="
          bg-white
          rounded-xl
          shadow-md
          p-8
          text-center
          hover:shadow-xl
          transition
          "
        >

          <FaChartLine className="text-4xl mx-auto text-blue-600" />

          <h3 className="mt-4 font-semibold">

            Analytics

          </h3>

        </Link>

      </div>

      {/* Recently Added Books */}

      <div className="bg-white rounded-xl shadow-md p-6 mb-10">

        <h2 className="text-2xl font-bold mb-6">

          Recently Added Books

        </h2>

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left py-3">Title</th>

              <th>Category</th>

              <th>Price</th>

              <th>Stock</th>

            </tr>

          </thead>

          <tbody>

            {

              books.map((book) => (

                <tr
                  key={book.id}
                  className="border-b"
                >

                  <td className="py-3">

                    {book.title}

                  </td>

                  <td>

                    {book.category}

                  </td>

                  <td>

                    ₹{book.price}

                  </td>

                  <td>

                    {book.stock}

                  </td>

                </tr>

              ))

            }

          </tbody>

        </table>

      </div>

      {/* Recent Orders */}

      <div className="bg-white rounded-xl shadow-md p-6">

        <h2 className="text-2xl font-bold mb-6">

          Recent Orders

        </h2>

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th>Customer</th>

              <th>Book</th>

              <th>Amount</th>

              <th>Status</th>

            </tr>

          </thead>

          <tbody>

            {

              orders.map((order) => (

                <tr
                  key={order.id}
                  className="border-b text-center"
                >

                  <td className="py-3">

                    {order.customer}

                  </td>

                  <td>

                    {order.book}

                  </td>

                  <td>

                    ₹{order.amount}

                  </td>

                  <td>

                    <span
                      className={`px-3 py-1 rounded-full text-white ${
                        order.status === "Delivered"
                          ? "bg-green-500"
                          : "bg-yellow-500"
                      }`}
                    >

                      {order.status}

                    </span>

                  </td>

                </tr>

              ))

            }

          </tbody>

        </table>

      </div>

    </DashboardLayout>

  );

}

export default SellerDashboard;