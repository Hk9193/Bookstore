import { Link } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";

function BuyerDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-[#1F3329]">Buyer Dashboard</h1>
          <p className="mt-3 text-[#55524A] max-w-2xl">
            Welcome back! Use the menu on the left or the buttons below to browse books, view your cart, and manage your orders.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Link
            to="/books"
            className="rounded-xl border border-[#EDE7D9] bg-white p-6 text-center transition hover:shadow-md"
          >
            <p className="text-sm uppercase tracking-[0.18em] text-[#B8934F]">Browse</p>
            <h2 className="mt-4 text-2xl font-semibold text-[#211F1B]">Books</h2>
            <p className="mt-2 text-[#55524A]">Discover new titles and add books to your cart.</p>
          </Link>

          <Link
            to="/cart"
            className="rounded-xl border border-[#EDE7D9] bg-white p-6 text-center transition hover:shadow-md"
          >
            <p className="text-sm uppercase tracking-[0.18em] text-[#B8934F]">Continue</p>
            <h2 className="mt-4 text-2xl font-semibold text-[#211F1B]">Cart</h2>
            <p className="mt-2 text-[#55524A]">Review items in your cart before checkout.</p>
          </Link>

          <Link
            to="/orders"
            className="rounded-xl border border-[#EDE7D9] bg-white p-6 text-center transition hover:shadow-md"
          >
            <p className="text-sm uppercase tracking-[0.18em] text-[#B8934F]">Track</p>
            <h2 className="mt-4 text-2xl font-semibold text-[#211F1B]">Orders</h2>
            <p className="mt-2 text-[#55524A]">See your previous purchases and order status.</p>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default BuyerDashboard;