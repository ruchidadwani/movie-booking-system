import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Booking() {

    const { showId } = useParams();

    const navigate = useNavigate();

    const [seats, setSeats] = useState(1);

    const handleBooking = async () => {

        try {

            const bookingData = {

                user: {
                    id: 1
                },

                show: {
                    id: showId
                },

                numberOfSeats: seats,

                totalAmount: seats * 250
            };

            await API.post(
                "/bookings",
                bookingData
            );

            alert("Booking Successful");

            navigate("/bookings");

        } catch (error) {

            console.log(error);

            alert("Booking Failed");
        }
    };

    return (

        <>
            <Navbar />

            <h1>Book Tickets</h1>

            <input
                type="number"
                value={seats}
                min="1"
                onChange={(e) =>
                    setSeats(e.target.value)
                }
            />

            <br /><br />

            <button onClick={handleBooking}>
                Confirm Booking
            </button>
        </>
    )
}

export default Booking