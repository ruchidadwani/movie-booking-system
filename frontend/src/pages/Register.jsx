import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.post(
                "/auth/register",
                formData
            );

            alert("Registration Successful");

            navigate("/");

        } catch (error) {

            console.log(error);

            alert("Registration Failed");
        }
    };

    return (

        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-black via-slate-900 to-slate-800">

            <form
                onSubmit={handleSubmit}
                className="bg-slate-900 p-10 rounded-2xl shadow-2xl w-[400px] border border-slate-700"
            >

                <h1 className="text-4xl font-bold text-center text-red-500 mb-8">
                    Create Account
                </h1>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    onChange={handleChange}
                    className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white border border-slate-600 outline-none focus:border-red-500"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    onChange={handleChange}
                    className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white border border-slate-600 outline-none focus:border-red-500"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    onChange={handleChange}
                    className="w-full p-3 mb-6 rounded-lg bg-slate-800 text-white border border-slate-600 outline-none focus:border-red-500"
                />

                <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 transition duration-300 p-3 rounded-lg text-lg font-semibold"
                >
                    Register
                </button>

                <p className="mt-6 text-center text-slate-300">

                    Already have an account?

                    <Link
                        to="/"
                        className="text-blue-400 ml-2 hover:text-blue-300"
                    >
                        Login
                    </Link>

                </p>

            </form>
        </div>
    )
}

export default Register