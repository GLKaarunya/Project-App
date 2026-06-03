import { useNavigate } from "react-router-dom";
import { 
  FiHome, 
  FiCircle, 
  FiSearch, 
  FiPlus, 
  FiUsers, 
  FiBell, 
  FiSend 
} from "react-icons/fi";
import { IoGameControllerOutline } from "react-icons/io5";

function Navbar() {

    const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
        window.location.reload();
    }

    return (
        <div className="bg-white shadow px-6 py-4 flex justify-between items-center">

            <h1 
                className="text-xl font-bold cursor-pointer"
                onClick={() => navigate("/")}
            >
                Dummy App
            </h1>

            <div className="flex items-center gap-20">

                <FiHome 
                    className="text-2xl cursor-pointer hover:scale-110 hover:text-green-700 transition"
                    onClick={() => navigate("./Home.jsx")}
                />

                <FiCircle className="text-2xl cursor-pointer hover:scale-110 hover:text-green-700 transition" />

                <FiSend 
                    className="text-2xl cursor-pointer hover:scale-110 hover:text-green-700 transition"
                    onClick={() => navigate("/messages")}
                />

                <FiBell 
                    className="text-2xl cursor-pointer hover:scale-110 hover:text-green-700 transition"
                    onClick={() => navigate("/notifications")}
                />

                <FiSearch 
                    className="text-2xl cursor-pointer hover:scale-110 hover:text-green-700 transition"
                    onClick={() => navigate("/search")}
                />

                <FiUsers 
                    className="text-2xl cursor-pointer hover:scale-110 hover:text-green-700 transition"
                    onClick={() => navigate("/community")}
                />

                <FiPlus 
                    className="text-2xl cursor-pointer hover:scale-110 hover:text-green-700 transition"
                    onClick={() => navigate("/create")}
                />

                <IoGameControllerOutline 
                    className="text-2xl cursor-pointer hover:scale-110 hover:text-green-700 transition"
                    onClick={() => navigate("/games")}
                />

            </div>

            <div className="flex items-center gap-4">

                <button
                    onClick={() => navigate("/")}
                    className="text-gray-700 hover:text-black transition"
                >
                    Home
                </button>

                <button
                    onClick={handleLogout}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                >
                    Logout
                </button>

            </div>

        </div>
    );
}

export default Navbar;