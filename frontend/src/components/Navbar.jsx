import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");

        navigate("/");
    };

    return (

        <div className="bg-slate-900 text-white px-8 py-4 flex justify-between items-center shadow-lg border-b border-slate-700">

            <h1 className="text-3xl font-bold text-red-500 cursor-pointer">
                🎬 Movie Booking
            </h1>

            <div className="flex gap-4">

                <button
                    onClick={() => navigate('/home')}
                    className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
                >
                    Movies
                </button>

                <button
                    onClick={() => navigate('/shows')}
                    className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg"
                >
                    Shows
                </button>

                <button
                    onClick={() => navigate('/bookings')}
                    className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
                >
                    My Bookings
                </button>

                <button
                    onClick={logout}
                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                >
                    Logout
                </button>

            </div>
        </div>
    )
}

export default Navbar