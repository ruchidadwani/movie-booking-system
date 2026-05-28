import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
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

            const response = await API.post(
                "/auth/login",
                formData
            );

            // Save JWT Token
            localStorage.setItem(
                "token",
                response.data.token
            );

            alert("Login Successful");

            navigate("/home");

        } catch (error) {

            console.log(error);

            alert("Invalid Credentials");
        }
    };

    return (

        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-950 via-black to-slate-900">

            <form
                onSubmit={handleSubmit}
                className="bg-slate-900 p-10 rounded-2xl shadow-2xl w-[400px] border border-slate-700"
            >

                <h1 className="text-4xl font-bold text-center text-red-500 mb-8">
                    Welcome Back 🎬
                </h1>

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
                    Login
                </button>

                <p className="mt-6 text-center text-slate-300">

                    New User?

                    <Link
                        to="/register"
                        className="text-blue-400 ml-2 hover:text-blue-300"
                    >
                        Register
                    </Link>

                </p>

            </form>

        </div>
    )
}

export default Login