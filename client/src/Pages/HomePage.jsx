import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Login from "../components/Authentication/Login";
import Signup from "../components/Authentication/Signup";
import { useState } from "react";

const HomePage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("userInfo"));

        if (user) navigate("/chats");
    }, [navigate]);

    const [activeTab, setActiveTab] = useState("login");

    return (
        <div className="container max-w-xl mx-auto mt-10 p-4">
            <div className="bg-gray-800 rounded-lg shadow-lg p-6 w-full text-center mb-4 glass">
                <h1 className="text-4xl font-sans text-white">Antigravity Chat</h1>
            </div>
            <div className="bg-gray-800 rounded-lg shadow-lg p-6 w-full glass">
                <div className="flex mb-4">
                    <button
                        className={`flex-1 py-2 rounded-l-lg ${activeTab === "login"
                                ? "bg-blue-600 text-white"
                                : "bg-gray-700 text-gray-300"
                            }`}
                        onClick={() => setActiveTab("login")}
                    >
                        Login
                    </button>
                    <button
                        className={`flex-1 py-2 rounded-r-lg ${activeTab === "signup"
                                ? "bg-blue-600 text-white"
                                : "bg-gray-700 text-gray-300"
                            }`}
                        onClick={() => setActiveTab("signup")}
                    >
                        Sign Up
                    </button>
                </div>
                {activeTab === "login" ? <Login /> : <Signup />}
            </div>
        </div>
    );
};

export default HomePage;
