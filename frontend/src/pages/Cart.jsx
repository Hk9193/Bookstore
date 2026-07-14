import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CartItem from "../components/CartItem";
import { clearCart, getCart, removeCartItem, updateCartItem } from "../api/cartApi";

function Cart() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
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

  useEffect(() => {
    fetchCart();
  }, []);

  const handleQuantityChange = async (bookId, quantity) => {
    if (quantity < 1) return;
    try {
      await updateCartItem(bookId, quantity);
      fetchCart();
    } catch (error) {
      alert(error.response?.data?.detail || "Unable to update cart");
    }
  };

  const handleRemove = async (bookId) => {
    try {
      await removeCartItem(bookId);
      fetchCart();
    } catch (error) {
      alert(error.response?.data?.detail || "Unable to remove item");
    }
  };

  const handleClearCart = async () => {
    try {
      await clearCart();
      fetchCart();
    } catch (error) {
      alert(error.response?.data?.detail || "Unable to clear cart");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#F1EEE3] px-6 py-10 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl text-[#211F1B]" style={{ fontFamily: "'Fraunces', serif" }}>Your Cart</h1>
              <p className="mt-2 text-[#55524A]">Review your selected books before checkout.</p>
            </div>
            {items.length > 0 && (
              <button onClick={handleClearCart} className="rounded-sm border border-[#EDE7D9] bg-white px-4 py-2 text-sm text-[#7A2E2E]">
                Clear cart
              </button>
            )}
          </div>

          {loading ? (
            <div className="rounded-sm border border-[#EDE7D9] bg-[#FBF9F2] p-10 text-center text-[#55524A]">
              Loading your cart...
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-sm border border-dashed border-[#B8934F] bg-[#FBF9F2] p-12 text-center text-[#55524A]">
              <h2 className="mb-3 text-2xl font-semibold text-[#211F1B]">Your cart is empty</h2>
              <p className="mb-6">Add a few books from the catalog to get started.</p>
              <button onClick={() => navigate("/books")} className="rounded-sm bg-[#1F3329] px-5 py-3 text-[#F4EFE3]">
                Browse books
              </button>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1.6fr_0.8fr]">
              <div className="space-y-4">
                {items.map((item) => (
                  <CartItem key={item._id} item={item} onQuantityChange={handleQuantityChange} onRemove={handleRemove} />
                ))}
              </div>

              <div className="rounded-sm border border-[#EDE7D9] bg-[#FBF9F2] p-6 shadow-[0_2px_10px_rgba(31,51,41,0.06)]">
                <h2 className="text-xl text-[#211F1B]" style={{ fontFamily: "'Fraunces', serif" }}>Order Summary</h2>
                <div className="mt-4 space-y-3 text-sm text-[#55524A]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹ {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between border-t border-[#EDE7D9] pt-3 text-base font-semibold text-[#211F1B]">
                    <span>Total</span>
                    <span>₹ {subtotal.toFixed(2)}</span>
                  </div>
                </div>
                <button onClick={() => navigate("/checkout")} className="mt-6 w-full rounded-sm bg-[#7A2E2E] px-4 py-3 text-[#F4EFE3]">
                  Proceed to checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Cart;
