import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getOrderById } from "../api/orderApi";

function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await getOrderById(id);
        setOrder(response.data.order);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#F1EEE3] px-6 py-10">Loading order...</div>
        <Footer />
      </>
    );
  }

  if (!order) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#F1EEE3] px-6 py-10">Order not found.</div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#F1EEE3] px-6 py-10 md:px-10">
        <div className="mx-auto max-w-5xl rounded-sm border border-[#EDE7D9] bg-[#FBF9F2] p-8">
          <h1 className="text-3xl text-[#211F1B]" style={{ fontFamily: "'Fraunces', serif" }}>Order Details</h1>
          <p className="mt-2 text-[#55524A]">Order ID: {order._id}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#EDE7D9] px-3 py-1 text-sm text-[#211F1B]">{order.status}</span>
            <span className="text-sm text-[#55524A]">Total: ₹ {order.total}</span>
          </div>

          <div className="mt-8 space-y-4">
            {order.items?.map((item) => (
              <div key={item.book_id} className="flex items-center justify-between border-t border-[#EDE7D9] pt-4">
                <div>
                  <p className="font-semibold text-[#211F1B]">{item.title}</p>
                  <p className="text-sm text-[#55524A]">Qty: {item.quantity}</p>
                </div>
                <p className="text-[#211F1B]">₹ {(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default OrderDetails;
