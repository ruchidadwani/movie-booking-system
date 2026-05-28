import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Home() {

    const [movies, setMovies] = useState([]);

    const getMovies = async () => {

        try {

            const response = await API.get("/movies");

            setMovies(response.data);

        } catch (error) {

            console.log(error);

            alert("Failed to fetch movies");
        }
    };

    useEffect(() => {

        getMovies();

    }, []);

    return (

        <div className="min-h-screen bg-slate-950 text-white">

            <Navbar />

            <div className="px-8 py-8">

                <h1 className="text-5xl font-bold text-center text-red-500 mb-10">
                    🎬 Latest Movies
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {
                        movies.map((movie) => (

                            <div
                                key={movie.id}
                                className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl border border-slate-700 hover:scale-105 transition duration-300"
                            >

                                <img
                                    src={movie.imageUrl}
                                    alt={movie.title}
                                    className="w-full h-[400px] object-cover"
                                />

                                <div className="p-5">

                                    <h2 className="text-3xl font-bold text-red-400 mb-4">
                                        {movie.title}
                                    </h2>

                                    <p className="text-slate-300 mb-2">
                                        🎭 Genre:
                                        <span className="text-white ml-2">
                                            {movie.genre}
                                        </span>
                                    </p>

                                    <p className="text-slate-300 mb-2">
                                        🌐 Language:
                                        <span className="text-white ml-2">
                                            {movie.language}
                                        </span>
                                    </p>

                                    <p className="text-slate-300 mb-5">
                                        ⏱ Duration:
                                        <span className="text-white ml-2">
                                            {movie.duration} mins
                                        </span>
                                    </p>

                                    <button
                                        className="w-full bg-red-600 hover:bg-red-700 transition duration-300 py-3 rounded-lg text-lg font-semibold"
                                    >
                                        Book Now
                                    </button>

                                </div>

                            </div>
                        ))
                    }

                </div>

            </div>

        </div>
    )
}

export default Home