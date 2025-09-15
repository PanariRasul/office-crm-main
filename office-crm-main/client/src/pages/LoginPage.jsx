import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleAuth = (e) => {
        e.preventDefault();
        setError("");

        if (!isLogin) {
            if (password !== confirmPassword) {
                setError("Passwords do not match!");
                return;
            }
            console.log("Account Created:", { username, email, password });
            setIsLogin(true);
            return;
        }

        login(email, "employee");
        navigate("/dashboard");
    };

    return (
        <div className="h-screen w-screen flex items-center justify-center bg-white">
            <div className="bg-white shadow-lg border border-gray-200 rounded-xl p-10 w-full max-w-md">
                <h1 className="text-3xl font-bold text-center text-black mb-6">
                    {isLogin ? "Welcome Back" : "Create an Account"}
                </h1>
                <form onSubmit={handleAuth} className="space-y-5">
                    {!isLogin && (
                        <div>
                            <label className="block text-black font-medium mb-1">
                                Username
                            </label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Your username"
                            />
                        </div>
                    )}
                    <div>
                        <label className="block text-black font-medium mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="you@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-black font-medium mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="••••••••"
                        />
                    </div>
                    {!isLogin && (
                        <div>
                            <label className="block text-black font-medium mb-1">
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                className={`w-full px-4 py-2 border rounded-lg text-black focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${confirmPassword && confirmPassword !== password
                                        ? "border-red-500"
                                        : "border-gray-300"
                                    }`}
                                placeholder="Re-enter password"
                            />
                            {confirmPassword && confirmPassword !== password && (
                                <p className="text-red-500 text-sm mt-1">
                                    Passwords do not match
                                </p>
                            )}
                        </div>
                    )}
                    {error && (
                        <p className="text-red-500 text-center font-medium">{error}</p>
                    )}
                    <button
                        type="submit"
                        disabled={!isLogin && password !== confirmPassword}
                        className={`w-full font-semibold py-2 px-4 rounded-lg transition ${!isLogin && password !== confirmPassword
                                ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                                : "bg-indigo-600 text-white hover:bg-indigo-700"
                            }`}
                    >
                        {isLogin ? "Login" : "Sign Up"}
                    </button>
                </form>
                <p className="text-center text-gray-600 mt-6">
                    {isLogin ? (
                        <>
                            Don’t have an account?{" "}
                            <button
                                onClick={() => setIsLogin(false)}
                                className="text-indigo-600 font-semibold hover:underline"
                            >
                                Sign Up
                            </button>
                        </>
                    ) : (
                        <>
                            Already registered?{" "}
                            <button
                                onClick={() => setIsLogin(true)}
                                className="text-indigo-600 font-semibold hover:underline"
                            >
                                Login
                            </button>
                        </>
                    )}
                </p>
            </div>
        </div>
    );
}
