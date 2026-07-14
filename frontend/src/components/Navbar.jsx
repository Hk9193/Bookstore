import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUser, isLoggedIn, logout } from "../utils/auth";

function NavLink({ to, children }) {
  return (
    <Link
      to={to}
      className="group relative text-[15px] text-[#EDE7D9]/85 hover:text-[#F4EFE3] transition-colors duration-300"
    >
      {children}

      <span className="absolute left-0 -bottom-1 h-[1.5px] w-full origin-left scale-x-0 bg-[#B8934F] transition-transform duration-300 group-hover:scale-x-100" />
    </Link>
  );
}

function Navbar() {

  const navigate = useNavigate();

  const authenticated = isLoggedIn();

  const user = getUser();

  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }

    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

    };

  }, []);

  const handleLogout = () => {

    logout();

    navigate("/login");

  };

  return (

    <nav className="sticky top-0 z-50 bg-[#1F3329] px-6 md:px-10 py-4 flex justify-between items-center shadow-[0_2px_12px_rgba(0,0,0,0.25)]">

      <Link
        to="/"
        className="text-3xl text-[#F4EFE3] tracking-tight"
        style={{
          fontFamily: "'Fraunces', serif",
          fontStyle: "italic",
          fontWeight: 500,
        }}
      >
        BookStore
      </Link>

      <div className="hidden md:flex items-center gap-9">

        <NavLink to="/">Home</NavLink>

        <NavLink to="/books">Books</NavLink>

        <NavLink to="/cart">Cart</NavLink>

        {authenticated ? (

          <>

            <NavLink to="/orders">Orders</NavLink>

            <div
              className="relative"
              ref={dropdownRef}
            >

              <button
                onClick={() => setOpen(!open)}
                className="
                  flex
                  items-center
                  gap-2
                  bg-[#9B3D3D]
                  hover:bg-[#823232]
                  text-white
                  px-4
                  py-2
                  rounded
                  transition-colors
                  duration-300
                "
              >
                <div
                  className="
                    w-7
                    h-7
                    rounded-full
                    bg-[#F4EFE3]
                    text-[#9B3D3D]
                    flex
                    items-center
                    justify-center
                    font-bold
                    text-sm
                  "
                >
                  {user?.name?.charAt(0).toUpperCase()}
                </div>

                <span>{user?.name}</span>

                <i
                  className={`fa-solid fa-chevron-down text-xs transition-transform duration-300 ${
                    open ? "rotate-180" : ""
                  }`}
                ></i>

              </button>

              {open && (

                <div
                  className="
                    absolute
                    right-0
                    mt-3
                    w-60
                    bg-[#FBF9F2]
                    border
                    border-[#E7DDC8]
                    rounded-lg
                    shadow-xl
                    overflow-hidden
                    z-50
                  "
                >

                  <Link
                    to="/profile"
                    onClick={() => setOpen(false)}
                    className="
                      block
                      px-5
                      py-3
                      text-[#1F3329]
                      hover:bg-[#F1E8D8]
                      transition-colors
                    "
                  >
                    👤 My Profile
                  </Link>

                  <Link
                    to="/cart"
                    onClick={() => setOpen(false)}
                    className="
                      block
                      px-5
                      py-3
                      text-[#1F3329]
                      hover:bg-[#F1E8D8]
                      transition-colors
                    "
                  >
                    🛒 My Cart
                  </Link>

                  <Link
                    to="/orders"
                    onClick={() => setOpen(false)}
                    className="
                      block
                      px-5
                      py-3
                      text-[#1F3329]
                      hover:bg-[#F1E8D8]
                      transition-colors
                    "
                  >
                    📦 My Orders
                  </Link>

                  <Link
                    to="/wishlist"
                    onClick={() => setOpen(false)}
                    className="
                      block
                      px-5
                      py-3
                      text-[#1F3329]
                      hover:bg-[#F1E8D8]
                      transition-colors
                    "
                  >
                    ❤️ Wishlist
                  </Link>

                  <Link
                    to="/settings"
                    onClick={() => setOpen(false)}
                    className="
                      block
                      px-5
                      py-3
                      text-[#1F3329]
                      hover:bg-[#F1E8D8]
                      transition-colors
                    "
                  >
                    ⚙️ Settings
                  </Link>

                  <hr className="border-[#DCCFB5]" />

                  <button
                    onClick={handleLogout}
                    className="
                      w-full
                      text-left
                      px-5
                      py-3
                      text-[#9B3D3D]
                      hover:bg-[#F5E5E3]
                      transition-colors
                    "
                  >
                    🚪 Logout
                  </button>

                </div>

              )}

            </div>

          </>

        ) : (

          <Link
            to="/login"
            className="
              ml-2
              px-5
              py-2
              rounded-sm
              bg-[#7A2E2E]
              text-[#F4EFE3]
              text-sm
              font-medium
              hover:bg-[#8F3737]
              transition-colors
              duration-300
            "
          >
            Login
          </Link>

        )}

      </div>

    </nav>

  );

}

export default Navbar;