import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Shows() {

    const [shows, setShows] = useState([]);

    const navigate = useNavigate();

    // Fetch shows
    const getShows = async () => {

        try {

            const response = await API.get("/shows");

            setShows(response.data);

        } catch (error) {

            console.log(error);

            alert("Failed to fetch shows");
        }
    };

    useEffect(() => {

        getShows();

    }, []);

    return (

        <>
            <Navbar />

            <h1>Available Shows</h1>

            {
                shows.map((show) => (

                    <div
                        key={show.id}
                        style={{
                            border: "1px solid black",
                            padding: "10px",
                            margin: "10px",
                            width: "350px"
                        }}
                    >

                        <h2>{show.movie.title}</h2>

                        <p>
                            Theater:
                            {show.theater.name}
                        </p>

                        <p>
                            Location:
                            {show.theater.location}
                        </p>

                        <p>
                            Time:
                            {show.showTime}
                        </p>

                        <p>
                            Price:
                            ₹{show.ticketPrice}
                        </p>

                        <button
                            onClick={() =>
                                navigate(`/booking/${show.id}`)
                            }
                        >
                            Book Tickets
                        </button>

                    </div>
                ))
            }
        </>
    )
}

export default Shows