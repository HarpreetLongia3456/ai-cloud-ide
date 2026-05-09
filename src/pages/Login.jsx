import { useState } from "react";

import axios from "axios";

export default function Login() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [message, setMessage] =
    useState("");

  const handleLogin = async (
    e
  ) => {

    e.preventDefault();

    try {

      const response =
        await axios.post(
          "http://localhost:5000/api/auth/login",
          {
            email,
            password,
          }
        );

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(
          response.data.user
        )
      );

      setMessage(
        "Login Successful ✅"
      );

    } catch (error) {

      setMessage(
        error.response?.data
          ?.message ||
          "Login Failed"
      );

    }
  };

  return (

    <div
      style={{
        height: "100vh",
        background:
          "#0f172a",
        display: "flex",
        justifyContent:
          "center",
        alignItems:
          "center",
      }}
    >

      <form
        onSubmit={handleLogin}
        style={{
          background:
            "#111827",
          padding: "40px",
          borderRadius: "14px",
          width: "400px",
          display: "flex",
          flexDirection:
            "column",
          gap: "18px",
        }}
      >

        <h1
          style={{
            color: "#22d3ee",
            textAlign: "center",
          }}
        >
          Login
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          style={inputStyle}
        />

        <button
          type="submit"
          style={buttonStyle}
        >
          Login
        </button>

        <p
          style={{
            color: "white",
            textAlign: "center",
          }}
        >
          {message}
        </p>

      </form>

    </div>
  );
}

const inputStyle = {

  padding: "12px",

  borderRadius: "8px",

  border: "none",

  background: "#1e293b",

  color: "white",

  fontSize: "15px",

};

const buttonStyle = {

  padding: "12px",

  border: "none",

  borderRadius: "8px",

  background: "#0891b2",

  color: "white",

  fontSize: "16px",

  cursor: "pointer",

  fontWeight: "bold",

};