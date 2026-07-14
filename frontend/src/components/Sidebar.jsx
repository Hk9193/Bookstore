import {
    FaHome,
    FaBook,
    FaShoppingCart,
    FaBox,
    FaPlus,
    FaUser
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Sidebar() {
    const role = typeof window !== "undefined" ? localStorage.getItem("role") : null;

    const buyerLinks = [
        { to: "/buyer", label: "Dashboard", icon: <FaHome /> },
        { to: "/books", label: "Books", icon: <FaBook /> },
        { to: "/cart", label: "Cart", icon: <FaShoppingCart /> },
        { to: "/orders", label: "Orders", icon: <FaBox /> },
        { to: "/profile", label: "Profile", icon: <FaUser /> },
    ];

    const sellerLinks = [
        { to: "/seller", label: "Dashboard", icon: <FaHome /> },
        { to: "/seller/add-book", label: "Add Book", icon: <FaPlus /> },
        { to: "/orders", label: "Orders", icon: <FaBox /> },
        { to: "/profile", label: "Profile", icon: <FaUser /> },
    ];

    const navLinks = role === "seller" ? sellerLinks : buyerLinks;

    return (
        <aside className="w-64 bg-slate-900 text-white min-h-screen">
            <h1 className="text-3xl font-bold p-6 border-b border-slate-700">BookStore</h1>
            <nav className="mt-6">
                {navLinks.map((link) => (
                    <Link
                        key={link.to}
                        to={link.to}
                        className="flex items-center gap-3 px-6 py-4 hover:bg-slate-700"
                    >
                        {link.icon}
                        {link.label}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}

export default Sidebar;