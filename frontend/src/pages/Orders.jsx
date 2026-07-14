import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getOrders } from "../api/orderApi";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await getOrders();
        setOrders(response.data.orders || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#F1EEE3] px-6 py-10 md:px-10">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-8 text-3xl text-[#211F1B]" style={{ fontFamily: "'Fraunces', serif" }}>Your Orders</h1>

          {loading ? (
            <div className="rounded-sm border border-[#EDE7D9] bg-[#FBF9F2] p-10 text-center text-[#55524A]">Loading your orders...</div>
          ) : orders.length === 0 ? (
            <div className="rounded-sm border border-dashed border-[#B8934F] bg-[#FBF9F2] p-10 text-center text-[#55524A]">You have no orders yet.</div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="rounded-sm border border-[#EDE7D9] bg-[#FBF9F2] p-6">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-sm text-[#55524A]">Order ID: {order._id}</p>
                      <p className="text-lg font-semibold text-[#211F1B]">₹ {order.total}</p>
                      <p className="text-sm text-[#55524A]">{order.shipping_address}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[#EDE7D9] px-3 py-1 text-sm text-[#211F1B]">{order.status}</span>
                      <Link to={`/orders/${order._id}`} className="rounded-sm bg-[#1F3329] px-4 py-2 text-sm text-[#F4EFE3]">
                        View details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Orders;
