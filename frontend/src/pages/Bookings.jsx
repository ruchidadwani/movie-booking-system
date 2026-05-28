import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Booking() {

    const { showId } = useParams();

    const navigate = useNavigate();

    // Selected seats
    const [selectedSeats, setSelectedSeats] = useState([]);

    // Total seats
    const seats = Array.from({ length: 40 }, (_, i) => i + 1);

    // Toggle seat selection
    const handleSeatClick = (seat) => {

        if(selectedSeats.includes(seat)) {

            setSelectedSeats(
                selectedSeats.filter(
                    (s) => s !== seat
                )
            );

        } else {

            setSelectedSeats([
                ...selectedSeats,
                seat
            ]);
        }
    };

    // Ticket price
    const ticketPrice = 250;

    // Total amount
    const totalAmount =
        selectedSeats.length * ticketPrice;

    // Booking API
    const handleBooking = async () => {

        if(selectedSeats.length === 0) {

            alert("Select at least 1 seat");

            return;
        }

        try {

            const bookingData = {

                user: {
                    id: 1
                },

                show: {
                    id: showId
                },

                numberOfSeats:
                    selectedSeats.length,

                totalAmount: totalAmount
            };

            await API.post(
                "/bookings",
                bookingData
            );

            alert("Booking Successful 🎉");

            navigate("/bookings");

        } catch (error) {

            console.log(error);

            alert("Booking Failed");
        }
    };

    return (

        <div className="min-h-screen bg-slate-950 text-white">

            <Navbar />

            <div className="flex flex-col items-center py-10">

                <h1 className="text-4xl font-bold text-red-500 mb-8">
                    Select Your Seats
                </h1>

                {/* SCREEN */}
                <div className="w-[500px] bg-gray-300 text-black text-center py-3 rounded-lg mb-10 font-bold shadow-lg">
                    SCREEN
                </div>

                {/* SEATS */}
                <div className="grid grid-cols-5 gap-5">

                    {
                        seats.map((seat) => (

                            <button
                                key={seat}

                                onClick={() =>
                                    handleSeatClick(seat)
                                }

                                className={`w-14 h-14 rounded-lg font-bold transition duration-300

                                ${
                                    selectedSeats.includes(seat)
                                    ?
                                    "bg-red-600 scale-110"
                                    :
                                    "bg-slate-700 hover:bg-slate-600"
                                }`}
                            >

                                {seat}

                            </button>
                        ))
                    }

                </div>

                {/* BOOKING INFO */}
                <div className="mt-10 bg-slate-900 p-6 rounded-2xl shadow-xl w-[400px] border border-slate-700">

                    <h2 className="text-2xl font-bold mb-4 text-green-400">
                        Booking Summary
                    </h2>

                    <p className="mb-3">
                        Selected Seats:
                    </p>

                    <div className="flex flex-wrap gap-2 mb-5">

                        {
                            selectedSeats.map((seat) => (

                                <span
                                    key={seat}
                                    className="bg-red-600 px-3 py-1 rounded-lg"
                                >
                                    {seat}
                                </span>
                            ))
                        }

                    </div>

                    <p className="mb-2">
                        Ticket Price:
                        ₹{ticketPrice}
                    </p>

                    <p className="mb-6 text-xl font-bold text-yellow-400">
                        Total:
                        ₹{totalAmount}
                    </p>

                    <button
                        onClick={handleBooking}
                        className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-lg text-lg font-semibold transition duration-300"
                    >
                        Confirm Booking
                    </button>

                </div>

            </div>

        </div>
    )
}

export default Booking