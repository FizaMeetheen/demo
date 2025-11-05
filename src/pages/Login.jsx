import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


function Login() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        const user = JSON.parse(sessionStorage.getItem("user"))
        if (user &&
            user.username == formData.username &&
            user.password == formData.password
        ) {
            alert("Welcome User")
            navigate('/home')

        }
        else {
            alert("Invalid username or password")
            setFormData({
                username: "",
                password: "",
            })
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br">
            <div className="bg-white shadow-lg rounded-2xl p-10 w-full max-w-md">
                <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">
                    Login
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block mb-2 text-gray-700 font-medium">
                            Username
                        </label>
                        <input
                            type="text"
                            name="username"
                            placeholder="Enter your username"
                            value={formData.username}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-lg "
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-gray-700 font-medium">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold transition duration-200"
                    >
                        Login
                    </button>
                </form>

                <p className="text-center text-sm text-gray-600 mt-6">
                    Don’t have an account?{" "}
                    <a
                        href="/register"
                        className="text-blue-600 font-semibold hover:underline"
                    >
                        Register
                    </a>
                </p>
            </div>
        </div>
    );
}

export default Login;
