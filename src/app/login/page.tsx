"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {

  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // SIGNUP FUNCTION
  const handleSignup = () => {

    if (!name || !email || !password) {
      alert("Please fill all fields!");
      return;
    }

    const existingUsers =
      JSON.parse(localStorage.getItem("users") || "[]");

    const userExists = existingUsers.find(
      (user: any) => user.email === email
    );

    if (userExists) {
      alert("User already registered!");
      return;
    }

    const newUser = {
      name,
      email,
      password,
    };

    existingUsers.push(newUser);

    localStorage.setItem(
      "users",
      JSON.stringify(existingUsers)
    );

    alert("Signup successful!");

    setIsLogin(true);

    setName("");
    setEmail("");
    setPassword("");
  };

  // LOGIN FUNCTION
  const handleLogin = () => {

    const existingUsers =
      JSON.parse(localStorage.getItem("users") || "[]");

    const matchedUser = existingUsers.find(
      (user: any) =>
        user.email === email &&
        user.password === password
    );

    if (!matchedUser) {
      alert("User not yet registered!");
      return;
    }

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(matchedUser)
    );

    alert("Login successful!");

    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 flex items-center justify-center p-6">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-md">

        {/* BACK BUTTON */}
        <Link href="/">
          <button className="mb-6 text-blue-700 font-semibold">
            ← Back to Home
          </button>
        </Link>

        {/* TITLE */}
        <h1 className="text-5xl font-bold text-center text-blue-700 mb-10">

          {isLogin ? "Login" : "Signup"}

        </h1>

        {/* NAME INPUT */}
        {!isLogin && (

          <input
            type="text"
            placeholder="Enter Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="w-full p-4 border rounded-2xl mb-5 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        )}

        {/* EMAIL INPUT */}
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full p-4 border rounded-2xl mb-5 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* PASSWORD INPUT */}
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full p-4 border rounded-2xl mb-8 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* BUTTON */}
        <button
          onClick={
            isLogin
              ? handleLogin
              : handleSignup
          }
          className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-2xl text-xl font-semibold transition"
        >

          {isLogin ? "Login" : "Signup"}

        </button>

        {/* TOGGLE */}
        <div className="text-center mt-8">

          {isLogin ? (

            <p className="text-lg">
              Don’t have an account?{" "}

              <button
                onClick={() =>
                  setIsLogin(false)
                }
                className="text-blue-700 font-bold hover:underline"
              >
                Signup
              </button>

            </p>

          ) : (

            <p className="text-lg">
              Already have an account?{" "}

              <button
                onClick={() =>
                  setIsLogin(true)
                }
                className="text-blue-700 font-bold hover:underline"
              >
                Login
              </button>

            </p>

          )}

        </div>

      </div>

    </div>
  );
}