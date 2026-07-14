import { FaBell } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Topbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        if (typeof window !== "undefined") {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            localStorage.removeItem("role");
        }
        navigate("/login");
    };

    return (
        <header className="bg-white shadow flex justify-between items-center px-8 py-4">
            <h2 className="text-2xl font-bold">Dashboard</h2>
            <div className="flex items-center gap-4">
                <FaBell className="text-xl cursor-pointer" />
                <button
                    onClick={handleLogout}
                    className="rounded-sm border border-slate-300 bg-slate-100 px-4 py-2 text-sm"
                >
                    Logout
                </button>
                <img
                    src="https://i.pravatar.cc/100"
                    alt="profile"
                    className="w-10 h-10 rounded-full"
                />
            </div>
        </header>
    );
}

export default Topbar;