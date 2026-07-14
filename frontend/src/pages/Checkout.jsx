import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getCart } from "../api/cartApi";
import { placeOrder } from "../api/orderApi";

function Checkout() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [formData, setFormData] = useState({ shipping_address: "", phone: "", payment_method: "COD" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await getCart();
        setItems(response.data.items || []);
        setSubtotal(response.data.subtotal || 0);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await placeOrder(formData);
      alert(response.data.message);
      navigate("/orders");
    } catch (error) {
      alert(error.response?.data?.detail || "Unable to place order");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#F1EEE3] px-6 py-10 md:px-10">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-8 text-3xl text-[#211F1B]" style={{ fontFamily: "'Fraunces', serif" }}>Checkout</h1>

          {loading ? (
            <div className="rounded-sm border border-[#EDE7D9] bg-[#FBF9F2] p-10 text-center text-[#55524A]">Preparing your order...</div>
          ) : items.length === 0 ? (
            <div className="rounded-sm border border-dashed border-[#B8934F] bg-[#FBF9F2] p-10 text-center text-[#55524A]">Your cart is empty.</div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <form onSubmit={handleSubmit} className="space-y-5 rounded-sm border border-[#EDE7D9] bg-[#FBF9F2] p-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#211F1B]">Shipping Address</label>
                  <textarea
                    required
                    rows="4"
                    value={formData.shipping_address}
                    onChange={(e) => setFormData({ ...formData, shipping_address: e.target.value })}
                    className="w-full rounded-sm border border-[#EDE7D9] bg-white p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#211F1B]">Phone Number</label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full rounded-sm border border-[#EDE7D9] bg-white p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#211F1B]">Payment Method</label>
                  <select
                    value={formData.payment_method}
                    onChange={(e) => setFormData({ ...formData, payment_method: e.target.value })}
                    className="w-full rounded-sm border border-[#EDE7D9] bg-white p-3"
                  >
                    <option value="COD">Cash on Delivery</option>
                    <option value="Card">Card</option>
                  </select>
                </div>

                <button type="submit" className="w-full rounded-sm bg-[#7A2E2E] px-4 py-3 text-[#F4EFE3]">
                  Place order
                </button>
              </form>

              <div className="rounded-sm border border-[#EDE7D9] bg-[#FBF9F2] p-6">
                <h2 className="text-xl text-[#211F1B]" style={{ fontFamily: "'Fraunces', serif" }}>Order Summary</h2>
                <div className="mt-4 space-y-3 text-sm text-[#55524A]">
                  {items.map((item) => (
                    <div key={item._id} className="flex justify-between gap-4">
                      <span>{item.title} × {item.quantity}</span>
                      <span>₹ {(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-between border-t border-[#EDE7D9] pt-4 text-base font-semibold text-[#211F1B]">
                  <span>Total</span>
                  <span>₹ {subtotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Checkout;
